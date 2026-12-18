import { LoggerService, validator } from '@sidekick-coder/zenith-kit/shared'
import type { ValidatorOutput } from '@sidekick-coder/zenith-kit/shared'

export interface ConfigSchema extends ValidatorOutput<typeof configSchema> { }

const v = validator.v

export function configSchema() {
    return v.object({
        log_level: v.optional(v.picklist(LoggerService.LEVELS), 'info'),
        pallet: v.optional(v.string()),
    })
}

