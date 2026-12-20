import { container, defineLink, defineStyle, logger } from '@sidekick-coder/zenith-kit/client'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import type { ValidatorInput } from '@sidekick-coder/zenith-kit/shared'
import type { FontFaceSchema, FontLinkSchema, FontSchema } from '#shared/schemas/fontSchema.ts'

export interface DefineFontsOptions extends ValidatorInput<typeof schema> { }
const v = validator.v

const schema = v.object({ context: v.optional(v.extras.array(v.string()), []), })

function addFontLink(link: FontLinkSchema) {
    defineLink({
        id: link.id,
        rel: link.rel as any,
        href: link.href,
        crossorigin: link.crossorigin,
    })
}

function addFontFace(face: FontFaceSchema, font: FontSchema) {
    const lines = [
        '@font-face {',
        `    font-family: '${font.name}';`,
        `    src: url('${face.src}') format('${face.format}');`,
        `    font-weight: ${face.weight};`,
        `    font-style: ${face.style};`,
        '}',
    ]

    defineStyle({
        id: face.id,
        innerHTML: lines.join('\n'),
    })

}

function addFont(font: FontSchema) { 
    for (const link of font.link) {
        addFontLink(link)
    }

    for (const face of font.face) {
        addFontFace(face, font)
    }
}

export function defineFonts(payload: DefineFontsOptions = {}) {
    const key = 'design.fonts'

    const options = validator.validate(payload, schema)

    if (!container.has(key)) {
        logger.warn('no fonts found in container')
        return
    }

    let fonts = container.get<FontSchema[]>(key).slice()

    fonts = fonts.filter(font => font.enabled)

    if (options.context.length) {
        fonts = fonts.filter(font => font.context.some(ctx => options.context.includes(ctx)))
    }

    fonts.forEach(font => addFont(font))
}
