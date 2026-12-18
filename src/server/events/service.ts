import { defineListener } from '@sidekick-coder/zenith-kit/server'
import { container, emmitter } from '@sidekick-coder/zenith-kit/server'
import DesignService from '#server/services/DesignService.ts'

export default defineListener('plugins:loaded', async () => {
    const design = new DesignService()

    container.set(DesignService, design)

    await emmitter.emitAndWait('design:registered', { design })

    await design.tokens.load()
})
