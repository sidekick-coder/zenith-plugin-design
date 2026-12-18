import { config } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import { tokenSchema } from '#shared/schemas/tokenSchema.ts'

export interface TokenData {
    name: string
    type: string
    value: string
    source?: string
}

export default class TokenService {
    public tokens: Map<string, TokenData>

    constructor() {
        this.tokens = new Map()
    }

    public add(data: TokenData) {
        this.tokens.set(data.name, data)
    }


    public async loadConfigTokens() {
        const tokens = validator.validate(
            config.get<Record<string, string | TokenData>>('design.tokens', {}),
            tokenSchema.record()
        )

        for (const [name, token] of Object.entries(tokens)) {
            this.add({
                name,
                type: token.type,
                value: token.value,
                source: 'config',
            })
        }
    }

    public async loadPalletTokens() {
        // later load pallet tokens
    }

    public async loadThemeTokens() {
        // later load theme tokens
    }

    public async load(){
        this.tokens.clear()

        await this.loadConfigTokens()
        await this.loadPalletTokens()
        await this.loadThemeTokens()
    }

    public list() {
        return Array.from(this.tokens.values())
    }

    public async put(data: Omit<TokenData, 'source'>) {
        config.set(`design.tokens.${data.name}`, `${data.type}:${data.value}`)

        this.add({
            ...data,
            source: 'config',
        })
    }

    public async remove(name: string) {
        config.unset(`design.tokens.${name}`)

        this.tokens.delete(name)
    }
}
