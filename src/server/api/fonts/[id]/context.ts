import { config, defineHandler } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'

export default defineHandler(async ({ params }) => {
    const id = validator.validate(params.id, v => v.string())

    return { context: config.get<string[]>(`design.fonts.${id}.context`, []), }
})
