import { validator } from '@sidekick-coder/zenith-kit/shared'
import type { ValidatorOutput } from '@sidekick-coder/zenith-kit/shared'

export interface TokenSchema extends ValidatorOutput<typeof tokenSchema> {}
export interface TokenRecordSchema extends ValidatorOutput<typeof tokenSchema.record> {}

const v = validator.v 

export function tokenSchema() {
    return v.object({
        name: v.string(),
        type: v.string(),
        value: v.string(),
    })
}

tokenSchema.record = () => validator.create(v => v.pipe(
    v.record(v.string(), v.union([tokenSchema(), v.string()])),
    v.transform(tokens => Object.fromEntries(
        Object.entries(tokens).map(([name, token]) => {
            if (typeof token !== 'string') {
                return [name, token]
            }

            const separator = token.indexOf(':')

            return [name, {
                name,
                type: separator === -1 ? 'string' : token.slice(0, separator),
                value: separator === -1 ? token : token.slice(separator + 1),
            }]
        })
    )),
))
