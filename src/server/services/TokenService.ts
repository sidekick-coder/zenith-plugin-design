import { config } from '@sidekick-coder/zenith-kit/server'
import { LoggerService, validator } from '@sidekick-coder/zenith-kit/shared'
import type PalletService from './PalletService.ts'
import type SystemService from './SystemService.ts'
import { tokenSchema } from '#shared/schemas/tokenSchema.ts'
import type { TokenSchema } from '#shared/schemas/tokenSchema.ts'
import { parseToken } from '#shared/utils/parseToken.ts'

export interface PalletServiceOptions {
    logger: LoggerService
    pallets: PalletService
    systems: SystemService
}

export default class TokenService {
    public tokens: Map<string, TokenSchema>

    public pallets: PalletService
    public logger: LoggerService
    public systems: SystemService

    constructor(options: PalletServiceOptions) {
        this.pallets = options.pallets
        this.logger = options.logger
        this.systems = options.systems
        this.tokens = new Map()
    }

    public add(data: TokenSchema) {
        this.tokens.set(data.name, data)
    }

    public async loadConfigTokens() {
        const tokens = validator.validate(
            config.get<Record<string, string>>('design.tokens', {}),
            tokenSchema.record()
        )

        for (const [name, token] of Object.entries(tokens)) {
            this.add({
                name,
                value: token.value,
                source: 'custom',
            })
        }
    }

    public async loadPalletTokens() {
        const id = config.get<string>('design.pallet')

        if (!id) {
            return
        }

        const pallet = this.pallets.find(id)

        if (!pallet) {
            this.logger.warn(`Pallet ${id} not found`)
            return
        }

        for (const [name, value] of Object.entries(pallet.tokens)) {
            this.add({
                name,
                value,
                source: `pallet:${id}`,
            })
        }
    }

    public async loadSystemTokens() {
        for (const system of this.systems.list()) {
            for (const [name, value] of Object.entries(system.tokens)) {
                this.add({
                    name,
                    value,
                    source: `system:${system.id}`,
                })
            }
        }
    }

    public async loadThemeTokens() {
        // later load theme tokens
    }

    public async load() {
        this.tokens.clear()

        await this.loadSystemTokens()
        await this.loadConfigTokens()
        await this.loadPalletTokens()
        await this.loadThemeTokens()
    }

    public list() {
        return Array.from(this.tokens.values())
    }

    public record() {
        const record = {} as Record<string, string>

        for (const token of this.tokens.values()) {
            record[token.name] = token.value
        }

        return record
    }

    public cssVars() {
        const vars = {} as Record<string, string>
        const types = ['color']

        for (const token of this.tokens.values()) {
            const parsed = parseToken(this.record(), token.value)

            if (types.includes(parsed.type) && parsed.value !== null) {
                vars[token.name] = parsed.value
            }
        }

        return vars
    }

    public async put(data: Omit<TokenSchema, 'source'>) {
        config.set(`design.tokens.${data.name}`, data.value)

        await this.load()
    }

    public async remove(name: string) {
        config.unset(`design.tokens.${name}`)

        await this.load()
    }
}
