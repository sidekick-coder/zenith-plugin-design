import { defineHandler } from '@sidekick-coder/zenith-kit/server'
import design from '#server/facades/design.ts'

export default defineHandler(async () => {
    return design.pallets.list()
})
