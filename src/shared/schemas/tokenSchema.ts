import { validator } from '@sidekick-coder/zenith-kit/shared'
import type { ValidatorInput, ValidatorOutput } from '@sidekick-coder/zenith-kit/shared'

export interface TokenSchema extends ValidatorOutput<typeof tokenSchema> {}
export interface TokenRecordSchema extends ValidatorOutput<typeof tokenSchema.record> {}
export interface TokenCssSchema extends ValidatorOutput<typeof tokenSchema.css> {}
export interface TokenCssInputSchema extends ValidatorInput<typeof tokenSchema.css> {}

const v = validator.v 

export function tokenSchema() {
    return v.object({
        name: v.string(),
        value: v.string(),
        source: v.optional(v.string()),
    })
}

tokenSchema.css = () => v.object({
    root: v.optional(v.string(), ':root'),
    source: v.optional(v.extras.array(v.string()), []),
})

tokenSchema.record = () => validator.create(v => v.pipe(
    v.record(v.string(), v.union([tokenSchema(), v.string()])),
    v.transform(tokens => Object.fromEntries(
        Object.entries(tokens).map(([name, token]) => {
            if (typeof token !== 'string') {
                return [name, token]
            }

            return [name, {
                name,
                value: token,
            }]
        })
    )),
))
