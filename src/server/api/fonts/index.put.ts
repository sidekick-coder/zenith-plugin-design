import { defineHandler } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import design from '#server/facades/design.ts'
import { fontSchema } from '#shared/schemas/fontSchema.ts'

export default defineHandler(async ({ body }) => {
    const payload = validator.validate(body, fontSchema)

    await design.fonts.put(payload)

    return payload
})
