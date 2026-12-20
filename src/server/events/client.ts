import { config, defineListener } from '@sidekick-coder/zenith-kit/server'
import design from '#server/facades/design.ts'

export default defineListener('http:context', ({ context }) => {
    const client = context.client

    client.config.set('design', config.get('design', {}))
    client.container.set('design.fonts', design.fonts.list())
})
