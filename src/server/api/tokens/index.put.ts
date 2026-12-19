import { defineHandler } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import design from '#server/facades/design.ts'
import { tokenSchema } from '#shared/schemas/tokenSchema.ts'

export default defineHandler(async ({ body }) => {
    const payload = validator.validate(body, tokenSchema)

    await design.tokens.put(payload)

    return { success: true, }
})
