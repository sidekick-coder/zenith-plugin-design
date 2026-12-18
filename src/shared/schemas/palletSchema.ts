import { validator } from '@sidekick-coder/zenith-kit/shared'
import type { ValidatorOutput } from '@sidekick-coder/zenith-kit/shared'

export interface PalletSchema extends ValidatorOutput<typeof palletSchema> {}
export interface PalletCreateSchema extends ValidatorOutput<typeof palletSchema.create> {}
export interface PalletUpdateSchema extends ValidatorOutput<typeof palletSchema.update> {}

const v = validator.v 

export function palletSchema() {
    return v.object({
        id: v.string(),
        name: v.optional(v.string()),
        tokens: v.optional(v.record(v.string(), v.string()), {}),
    })
}

palletSchema.create = () => validator.create(v => v.object({
    id: v.string(),
    name: v.optional(v.string()),
}))

palletSchema.update = () => validator.create(v => v.object({ name: v.optional(v.string()), }))
