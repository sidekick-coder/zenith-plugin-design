import { defineHandler } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import design from '#server/facades/design.ts'

export default defineHandler(async ({ params }) => {
    const id = validator.validate(params.id, v => v.string())
    const font = design.fonts.toggle(id)

    if (!font) {
        return { success: false, }
    }

    return font
})
