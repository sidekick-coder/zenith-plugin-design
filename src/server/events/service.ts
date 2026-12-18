import { config, defineListener, logger } from '@sidekick-coder/zenith-kit/server'
import { container, emmitter } from '@sidekick-coder/zenith-kit/server'
import { firstDefined } from '@sidekick-coder/zenith-kit/shared'
import DesignService from '#server/services/DesignService.ts'

export default defineListener('plugins:loaded', async () => {
    const design = new DesignService({
        logger: logger.child({
            label: 'design',
            level: firstDefined(
                config.get('design.log_level'),
                logger.level,
            )
        })
    })

    container.set(DesignService, design)

    await emmitter.emitAndWait('design:registered', { design })

    await design.tokens.load()
})
