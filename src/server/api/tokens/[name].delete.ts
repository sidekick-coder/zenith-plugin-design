import { defineHandler } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import design from '#server/facades/design.ts'

export default defineHandler(async ({ params }) => {
    const name = validator.validate(params.name, v => v.string())

    await design.tokens.remove(name)

    return { success: true, }
})
