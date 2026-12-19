import { config, defineHandler } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import design from '#server/facades/design.ts'

export default defineHandler(async ({ params }) => {
    const id = validator.validate(params.id, v => v.string())

    if (!design.pallets.find(id)) {
        throw new Error(`Pallet ${id} not found`)
    }

    config.set('design.pallet', id)
    await design.tokens.load()

    return { success: true, }
})
