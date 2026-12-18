import { defineHandler } from '@sidekick-coder/zenith-kit/server'
import design from '#server/facades/design.ts'

export default defineHandler(async () => {
    await design.pallets.load()

    return { success: true, }
})
