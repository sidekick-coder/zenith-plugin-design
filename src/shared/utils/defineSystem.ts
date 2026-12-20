import { validator } from '@sidekick-coder/zenith-kit/shared'
import { systemSchema  } from '#shared/schemas/systemSchema.ts'
import type { SystemSchema } from '#shared/schemas/systemSchema.ts'

export function defineSystem(payload: SystemSchema) {
    return validator.validate(payload, systemSchema)
}
