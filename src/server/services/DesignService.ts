import { LoggerService } from '@sidekick-coder/zenith-kit/shared'
import TokenService from './TokenService.ts'
import PalletService from './PalletService.ts'
import SystemService from './SystemService.ts'

export interface DesignServiceOptions {
    logger?: LoggerService
}

export default class DesignService {
    public static __container_key = 'DesignService'

    public pallets: PalletService
    public tokens: TokenService
    public systems: SystemService

    public logger: LoggerService

    constructor(options: DesignServiceOptions = {}) {
        this.logger = options.logger ?? new LoggerService()

        this.pallets = new PalletService({ logger: this.logger })
        this.systems = new SystemService({ logger: this.logger  })

        this.tokens = new TokenService({
            logger: this.logger,
            pallets: this.pallets,
            systems: this.systems,
        })
    }

    public async load() {
        await this.pallets.load()
        await this.tokens.load()
    }
}
