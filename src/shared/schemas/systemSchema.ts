import { validator } from '@sidekick-coder/zenith-kit/shared'
import type { ValidatorOutput } from '@sidekick-coder/zenith-kit/shared'

export interface SystemSchema extends ValidatorOutput<typeof systemSchema> {}

const v = validator.v 

export function systemSchema() {
    return v.object({
        id: v.string(),
        name: v.string(),
        tokens: v.optional(v.record(v.string(), v.string()), {}),
    })
}
