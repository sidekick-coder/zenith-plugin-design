import { config } from '@sidekick-coder/zenith-kit/server'
import { o } from '@sidekick-coder/zenith-kit/server/MiddlewareRegistry-DpritZdo'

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

    public async put(name: string, value: string) {
        config.set(`design.tokens.${name}`, value)

        this.add({
            name,
            type: 'string',
            value,
            source: 'config',
        })
    }

    public async remove(name: string) {
        config.unset(`design.tokens.${name}`)

        this.tokens.delete(name)
    }
}
