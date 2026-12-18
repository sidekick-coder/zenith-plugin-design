import { validator  } from '@sidekick-coder/zenith-kit/shared'
import type { ValidatorOutput } from '@sidekick-coder/zenith-kit/shared'

export interface TokenSchema extends ValidatorOutput<typeof tokenSchema> {}

const v = validator.v 

export function tokenSchema() {
    return v.object({
        name: v.string(),
        type: v.string(),
        value: v.string(),
    })
}
