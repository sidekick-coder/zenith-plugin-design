import { defineHandler } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import design from '#server/facades/design.ts'
import { palletSchema } from '#shared/schemas/palletSchema.ts'

export default defineHandler(async ({ body }) => {
    const payload = validator.validate(body, palletSchema.create())

    await design.pallets.put(payload)

    return payload
})
