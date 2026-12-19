import fs from 'fs'
import path from 'path'
import template from 'lodash-es/template.js'
import { $try, firstDefined, LoggerService, validator } from '@sidekick-coder/zenith-kit/shared'
import { config, dataPath, directoryExists, fileExists, readAndParse } from '@sidekick-coder/zenith-kit/server'
import { yml } from '@sidekick-coder/zenith-kit/shared'
import { set } from 'lodash-es'
import { palletSchema } from '#shared/schemas/palletSchema.ts'
import type { PalletSchema } from '#shared/schemas/palletSchema.ts'


export interface PalletSource {
    id: string
    directory: string
}

export interface PalletServiceOptions {
    logger?: LoggerService
}


export default class PalletService {
    public sources: Map<string, PalletSource>
    public pallets: Map<string, PalletSchema>
    public logger: LoggerService

    constructor(options: PalletServiceOptions = {}) {
        this.logger = options.logger ?? new LoggerService()

        this.sources = new Map()
        this.pallets = new Map()

        // default
        this.addSource({
            id: 'default',
            directory: path.resolve(import.meta.dirname, '../pallets'),
        })

        // user 
        this.addSource({
            id: 'user',
            directory: dataPath('pallets'),
        })
    }

    public add(pallet: PalletSchema) {
        this.pallets.set(pallet.id, {
            id: pallet.id,
            source: pallet.source,
            name: pallet.name,
            tokens: pallet.tokens ?? {},
            options: pallet.options ?? {},
            config: pallet.config ?? {},
        })
    }

    public addSource(source: PalletSource) {
        this.sources.set(source.id, source)
    }

    public async loadFile(filename: string, source = 'unknown') {
        const data = await readAndParse(filename)

        if (!data) {
            this.logger.warn('failed to read pallet file', { filename })
            return
        }

        const [error, pallet] = $try.sync(() => validator.validate(data, palletSchema))

        if (error) {
            this.logger.warn('failed to validate pallet file', {
                filename,
                error
            })
            return
        }

        this.add({
            ...pallet,
            source,
        })

        return pallet
    }

    public async loadDirectory(directory: string, source = 'unknown') {
        const filename = path.join(directory, 'index.yml')
        const data = await readAndParse(filename) as Record<string, unknown> | null

        if (!data) {
            this.logger.warn('failed to read pallet directory index', { directory })
            return
        }

        const [error, resolved] = await $try(() => this.resolve(directory, data))

        if (error) {
            this.logger.warn('failed to validate pallet directory index', {
                filename,
                error,
            })
            return
        }

        const pallet = validator.validate(resolved, palletSchema)

        this.add({
            ...pallet,
            source,
        })

        return pallet
    }

    public async resolve(directory: string, payload: Record<string, unknown>) {
        const context: Record<string, unknown> = { options: {}, }

        let options = payload.options || {}

        if (typeof options === 'string' && options.startsWith('@')) {
            const filename = path.resolve(directory, options.slice(1))

            const data = await readAndParse(filename)


            if (!data) {
                this.logger.warn('failed to read pallet options file', { filename })
            }

            if (data) {
                options = data

                this.logger.verbose('loaded pallet options file', {
                    filename,
                    options 
                })
            }
        }

        for (const [key, def] of Object.entries(options ?? {})) {
            const value = firstDefined(
                config.get(`design.pallets.${payload.id}.${key}`),
                def.default,
            )

            if (value) {
                set(context, `options.${key}`, value)
            }
        }

        this.logger.verbose('resolved pallet options', {
            id: payload.id,
            options: context.options 
        })

        const tokens: Record<string, string> = {}

        const all = Array.isArray(payload.tokens) ? payload.tokens : [payload.tokens]
        const records = all.filter(v => typeof v === 'object') as Record<string, string>[]
        const references = all.filter(v => typeof v === 'string') as string[]

        for (const record of records) {
            Object.assign(tokens, record)
        }

        for (const reference of references) {
            const resolved = this.interpolate(reference, context)

            if (!resolved.startsWith('@')) {
                this.logger.warn('invalid pallet token reference', {
                    reference,
                    resolved,
                })
                continue
            }

            const filename = path.resolve(directory, resolved.slice(1))
            const data = await readAndParse(filename)

            if (!data) {
                this.logger.warn('failed to read pallet token file', { filename })
                continue
            }

            const [error, tokenRecord] = $try.sync(() => validator.validate(data, v => v.record(v.string(), v.string())))

            if (error) {
                this.logger.warn('failed to validate pallet token file', {
                    filename,
                    error,
                })
                continue
            }

            Object.assign(tokens, tokenRecord)
        }

        for (const [name, value] of Object.entries(tokens)) {
            tokens[name] = this.interpolate(value, context)
        }

        return {
            id: payload.id,
            name: payload.name,
            options: options,
            config: config.get(`design.pallets.${payload.id}`) ?? {},
            tokens,
        }
    }

    private interpolate(value: string, context: Record<string, unknown>) {
        return template(value, { interpolate: /{{([\s\S]+?)}}/g, })(context)
    }

    public async loadSource(source: PalletSource) {
        if (!(await directoryExists(source.directory))) {
            return this.logger.verbose('source does not exist', { source })
        }

        const files = await fs.promises.readdir(source.directory)

        for (const file of files) {
            const filename = path.join(source.directory, file)
            const stats = await fs.promises.stat(filename)

            const pallet = stats.isDirectory()
                ? await this.loadDirectory(filename, source.id)
                : await this.loadFile(filename, source.id)

            this.logger.verbose('loaded pallet file', {
                filename,
                source: source,
                pallet
            })
        }
    }

    public async load() {
        this.pallets.clear()

        for (const source of this.sources.values()) {
            await this.loadSource(source)
        }
    }

    public list() {
        return Array.from(this.pallets.values())
    }

    public find(id: string) {
        return this.pallets.get(id)
    }

    public async put(payload: PalletSchema) {
        const pallet = validator.validate(payload, palletSchema)
        const filename = dataPath('pallets', `${pallet.id}.yml`)

        const content = yml.stringify(pallet)

        await fs.promises.mkdir(path.dirname(filename), { recursive: true })

        await fs.promises.writeFile(filename, content, 'utf-8')

        this.add({
            ...pallet,
            source: 'user',
        })
    }

    public async remove(id: string) {
        const filename = dataPath('pallets', `${id}.yml`)

        if (!(await fileExists(filename))) {
            this.logger.warn('pallet file does not exist', { filename })
            return
        }

        await fs.promises.unlink(filename)

        this.pallets.delete(id)
    }


}
