import { config, defineHandler } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import { configSchema } from '#shared/schemas/configSchema.ts'

export default defineHandler(async ({ body }) => {
    const payload = validator.validate(body, configSchema)

    config.set('design.log_level', payload.log_level)
    config.set('design.pallet', payload.pallet)

    return validator.validate(config.get('design', {}), configSchema)
})
