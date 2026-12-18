import { validator } from '@sidekick-coder/zenith-kit/shared'
import type { ValidatorOutput } from '@sidekick-coder/zenith-kit/shared'

export interface PalletSchema extends ValidatorOutput<typeof palletSchema> {}
export interface PalletCreateSchema extends ValidatorOutput<typeof palletSchema.create> {}
export interface PalletUpdateSchema extends ValidatorOutput<typeof palletSchema.update> {}

const v = validator.v 

const option = v.looseObject({
    type: v.picklist(['string', 'select']),
    label: v.optional(v.string()),
    description: v.optional(v.string()),
    default: v.optional(v.string()),
})

export function palletSchema() {
    return v.object({
        id: v.string(),
        source: v.optional(v.string()),
        name: v.optional(v.string()),
        tokens: v.optional(v.record(v.string(), v.string()), {}),
        options: v.optional(v.record(v.string(), option), {}),
        config: v.optional(v.record(v.string(), v.any()), {}),
    })
}

palletSchema.create = () => validator.create(v => v.object({
    id: v.string(),
    name: v.optional(v.string()),
}))

palletSchema.update = () => validator.create(v => v.object({ name: v.optional(v.string()), }))
