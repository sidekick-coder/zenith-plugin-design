import fs from 'fs'
import path from 'path'
import { $try, LoggerService, validator } from '@sidekick-coder/zenith-kit/shared'
import { dataPath, directoryExists, fileExists, readAndParse } from '@sidekick-coder/zenith-kit/server'
import { yml } from '@sidekick-coder/zenith-kit/shared'
import { palletSchema } from '#shared/schemas/palletSchema.ts'
import type { PalletSchema } from '#shared/schemas/palletSchema.ts'

export interface PalletSource {
    id: string
    directory: string
}

export interface PalletServiceOptions {
    logger?: LoggerService
}

export interface PalletData extends PalletSchema {
    source: string
}

export default class PalletService {
    public sources: Map<string, PalletSource>
    public pallets: Map<string, PalletData>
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

    public add(pallet: PalletData) {
        this.pallets.set(pallet.id, pallet)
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

        const [error, pallet] = $try.sync(() => validator.validate({
            id: data.id,
            name: data.name,
            tokens: {},
        }, palletSchema))

        if (error) {
            this.logger.warn('failed to validate pallet directory index', {
                filename,
                error,
            })
            return
        }

        this.add({
            ...pallet,
            source,
        })

        return pallet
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
