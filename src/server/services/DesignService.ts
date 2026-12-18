import { LoggerService } from '@sidekick-coder/zenith-kit/shared'
import TokenService from './TokenService.ts'
import PalletService from './PalletService.ts'

export interface DesignServiceOptions {
    logger?: LoggerService
}

export default class DesignService {
    public static __container_key = 'DesignService'

    public pallets: PalletService
    public tokens: TokenService
    public logger: LoggerService

    constructor(options: DesignServiceOptions = {}) {
        this.logger = options.logger ?? new LoggerService()

        this.tokens = new TokenService()

        this.pallets = new PalletService({ logger: this.logger })
    }

    public async load() {
        await this.pallets.load()
        await this.tokens.load()
    }
}
