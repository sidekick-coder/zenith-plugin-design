import { validator } from '@sidekick-coder/zenith-kit/shared'
import type { ValidatorOutput } from '@sidekick-coder/zenith-kit/shared'

export interface FontSchema extends ValidatorOutput<typeof fontSchema> {}

const v = validator.v 

const face = v.object({
    id: v.string(),
    src: v.string(),
    weight: v.number(),
    style: v.string(),
    format: v.string(),
})

const link = v.looseObject({
    rel: v.string(),
    href: v.string(),
    crossorigin: v.optional(v.boolean()),
})

export function fontSchema() {
    return v.object({
        id: v.string(),
        source: v.optional(v.string(), 'unknown'),
        name: v.string(),
        description: v.optional(v.string(), ''),
        enabled: v.optional(v.boolean(), false),
        face: v.optional(v.extras.array(face), []),
        link: v.optional(v.extras.array(link), []),
    })
}

