import { LoggerService } from '@sidekick-coder/zenith-kit/shared'
import type { SystemSchema } from '@sidekick-coder/zenith-plugin-design/shared'
import type PalletService from './PalletService.ts'

export interface SystemServiceOptions {
    logger: LoggerService
    pallets: PalletService
}

export default class SystemService {
    public systems: Map<string, SystemSchema>
    public logger: LoggerService

    constructor(options: SystemServiceOptions) {
        this.logger = options.logger
        this.systems = new Map()
    }

    public add(data: SystemSchema) {
        this.systems.set(data.id, data)
    }

    public list() {
        return Array.from(this.systems.values())
    }

    public async remove(name: string) {
        this.systems.delete(name)
    }
}
