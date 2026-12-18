import { defineHandler } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import design from '#server/facades/design.ts'

export default defineHandler(async ({ params }) => {
    const id = validator.validate(params.id, v => v.string())

    await design.pallets.remove(id)

    return { success: true, }
})
