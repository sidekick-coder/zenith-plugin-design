import { config, defineListener } from '@sidekick-coder/zenith-kit/server'
import design from '#server/facades/design.ts'

export default defineListener('http:context', ({ context }) => {
    const client = context.client
    //
    // const vars = design.tokens.cssVars()
    //
    // const lines = [] as string[]
    //
    // lines.push(':root {')
    //
    // for (const [key, value] of Object.entries(vars)) {
    //     lines.push(`  --${key}: ${value};`)
    // }
    //
    // lines.push('}')
    //
    // client.addStyle({
    //     id: 'design-tokens',
    //     innerHTML: lines.join('\n'),
    //     tagPosition: 'bodyOpen'
    // })

    client.config.set('design', config.get('design', {}))
})
