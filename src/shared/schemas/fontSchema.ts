import { validator } from '@sidekick-coder/zenith-kit/shared'
import type { ValidatorOutput } from '@sidekick-coder/zenith-kit/shared'

export interface FontSchema extends ValidatorOutput<typeof fontSchema> { }
export interface FontFaceSchema extends ValidatorOutput<typeof face> { }
export interface FontLinkSchema extends ValidatorOutput<typeof link> { }

const v = validator.v

const face = v.object({
    id: v.string(),
    src: v.string(),
    weight: v.number(),
    style: v.string(),
    format: v.string(),
})

const crossorigin = v.pipe(
    v.union([v.picklist(['anonymous', 'use-credentials']), v.boolean()]),
    v.transform(value => {
        if (typeof value === 'boolean') {
            return value ? 'anonymous' : undefined
        }

        return value
    }),
)

const link = v.looseObject({
    id: v.string(),
    rel: v.picklist(['stylesheet', 'preconnect']),
    href: v.string(),
    crossorigin: v.optional(crossorigin),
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
        context: v.optional(v.extras.array(v.string()), []),
    })
}

