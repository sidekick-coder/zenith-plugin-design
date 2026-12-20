import path from 'path'
import fs from 'fs'
import { $try, LoggerService, validator } from '@sidekick-coder/zenith-kit/shared'
import { dataPath, directoryExists, readAndParse } from '@sidekick-coder/zenith-kit/server'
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
        this.fonts.set(font.id, font)
    }

    public remove(id: string) {
        this.fonts.delete(id)
    }

    public find(id: string) {
        return this.fonts.get(id)
    }

    public list() {
        return Array.from(this.fonts.values())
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
