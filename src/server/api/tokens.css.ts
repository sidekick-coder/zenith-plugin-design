import { defineHandler } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import { groupBy } from 'lodash-es'
import design from '#server/facades/design.ts'
import { parseToken } from '#shared/expose.ts'

export default defineHandler(async ({ query, response }) => {

    const payload = validator.validate(query, v => v.object({
        root: v.optional(v.string(), ':root'),
        source: v.optional(v.extras.array(v.string()), []),
    }))

    let tokens = design.tokens.list()
    const record = design.tokens.record()

    function include(source?: string) {
        return payload.source.some(s => s === source || s === `${source}*`)
    }

    if (payload.source.length > 0) {
        tokens = tokens.filter(t => t.source && include(t.source))
    }

    const lines = [] as string[]

    lines.push(`${payload.root} {`)

    const groups = groupBy(tokens, 'source')

    for (const [source, tokens] of Object.entries(groups)) {

        lines.push(`  /* ${source} */`)

        for (const token of tokens) {
            const parsed = parseToken(record, token.value)

            if (!parsed) {
                continue
            }

            lines.push(`  --${token.name}: ${parsed.value};`)
        }

    }

    lines.push('}')

    const content = lines.join('\n')

    response.set('Content-Type', 'text/css')

    return content

})
