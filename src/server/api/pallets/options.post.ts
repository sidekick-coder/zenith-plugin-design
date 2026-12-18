import { config, defineHandler } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import design from '#server/facades/design.ts'

export default defineHandler(async ({ body }) => {
    const payload = validator.validate(body, v => v.object({
        id: v.string(),
        options: v.record(v.string(), v.any()),
    }))

    config.set(`design.pallets.${payload.id}`, payload.options)

    await design.pallets.load()

    return { success: true, }
})
