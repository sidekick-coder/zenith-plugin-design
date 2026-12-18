import { defineHandler } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import design from '#server/facades/design.ts'

export default defineHandler(async ({ body }) => {
    const payload = validator.validate(body, v => v.object({
        name: v.string(),
        value: v.string(),
    }))

    await design.tokens.put(payload.name, payload.value)

    return { success: true, }
})
