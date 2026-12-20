import path from 'path'
import fs from 'fs'
import { $try, LoggerService, validator } from '@sidekick-coder/zenith-kit/shared'
import { config, dataPath, directoryExists, fileExists, readAndParse } from '@sidekick-coder/zenith-kit/server'
import { yml } from '@sidekick-coder/zenith-kit/shared'
import { fontSchema  } from '#shared/schemas/fontSchema.ts'
import type { FontSchema } from '#shared/schemas/fontSchema.ts'

export interface FontServiceOptions {
    logger?: LoggerService
}

export interface FontSource {
    id: string
    directory: string
}

export default class FontService {
    public logger: LoggerService
    public fonts: Map<string, FontSchema>
    public sources: Map<string, FontSource>

    constructor(options: FontServiceOptions = {}) {
        this.logger = options.logger ?? new LoggerService()

        this.fonts = new Map()
        this.sources = new Map()

        // defaults
        this.addSource({
            id: 'default',
            directory: path.resolve(import.meta.dirname, '../fonts'),
        })

        // user
        this.addSource({
            id: 'user',
            directory: dataPath('fonts'),
        })
    }

    public add(font: FontSchema) {
        this.fonts.set(font.id, {
            ...font,
            enabled: config.get(`design.fonts.${font.id}.enabled`, font.enabled),
        })
    }

    public find(id: string) {
        return this.fonts.get(id)
    }

    public list() {
        return Array.from(this.fonts.values())
    }

    public toggle(id: string) {
        const font = this.find(id)

        if (!font) {
            return
        }

        const enabled = !font.enabled

        config.set(`design.fonts.${id}.enabled`, enabled)
        this.add({
            ...font,
            enabled,
        })

        return this.find(id)
    }

    public async put(payload: FontSchema) {
        const font = validator.validate(payload, fontSchema)
        const filename = dataPath('fonts', font.id, 'index.yml')
        const definition = { ...font }

        delete definition.enabled

        await fs.promises.mkdir(path.dirname(filename), { recursive: true })
        await fs.promises.writeFile(filename, yml.stringify(definition), 'utf-8')

        this.add({
            ...font,
            source: 'user',
        })
    }

    public async remove(id: string) {
        const filename = dataPath('fonts', id, 'index.yml')

        if (!(await fileExists(filename))) {
            this.logger.warn('font file does not exist', { filename })
            return
        }

        await fs.promises.rm(path.dirname(filename), {
            recursive: true,
            force: true,
        })

        this.fonts.delete(id)
    }

    public addSource(source: FontSource) {
        this.sources.set(source.id, source)
    }

    public async loadSource(source: FontSource) {
        if (!(await directoryExists(source.directory))) {
            this.logger.verbose('source directory don\'t exists\'', { source })
            return
        }

        const folders = await fs.promises.readdir(source.directory, { withFileTypes: true })

        for (const folder of folders) {
            if (!folder.isDirectory()) {
                continue
            }

            const filename = path.join(source.directory, folder.name, 'index.yml')

            const data = await readAndParse(filename)

            const [error, font] = $try.sync(() => validator.validate(data, fontSchema))

            if (error) {
                this.logger.warn('failed to validate font file', {
                    filename,
                    error
                })
                continue
            }

            this.add({
                ...font,
                source: source.id,
            })
        }
    }

    public async load() {
        this.fonts.clear()

        for (const source of this.sources.values()) {
            await this.loadSource(source)
        }
    }
}
