import { config, defineHandler } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import { design } from '#server/expose.ts'

const schema = validator.create(v => v.object({ context: v.extras.array(v.string()), }))

export default defineHandler(async ({ params, body }) => {
    const id = validator.validate(params.id, v => v.string())
    const payload = validator.validate(body, schema)

    config.set(`design.fonts.${id}.context`, payload.context)

    await design.fonts.load()

    return payload
})
