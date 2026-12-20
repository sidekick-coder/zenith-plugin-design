import { defineLink, makeUrl } from '@sidekick-coder/zenith-kit/client'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import { tokenSchema   } from '#shared/expose.ts'
import type { TokenCssInputSchema } from '#shared/expose.ts'

export interface DefineTokenLinkOptions extends TokenCssInputSchema {
    id?: string
}

export function defineTokenLink(payload: DefineTokenLinkOptions = {}): any {
    const options = validator.validate(payload, v => v.intersect([
        tokenSchema.css(),
        v.object({ id: v.optional(v.string(), 'tokens'), })
    ]))

    const query = {
        root: options.root,
        source: options.source,
    }

    return defineLink({
        id: options.id,
        rel: 'stylesheet',
        href: makeUrl('/api/design/tokens.css', { query }),
        tagPosition: 'bodyOpen'
    })
}
