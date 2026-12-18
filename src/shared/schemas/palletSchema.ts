import { validator  } from '@sidekick-coder/zenith-kit/shared'
import type { ValidatorOutput } from '@sidekick-coder/zenith-kit/shared'

export interface PalletSchema extends ValidatorOutput<typeof palletSchema> {}

const v = validator.v 

const tokens = v.object({
    background: v.string(),
    foreground: v.string(),

    primary: v.string(),
    primary_foreground: v.string(),

    secondary: v.string(),
    secondary_foreground: v.string(),

    accent: v.string(),
    accent_foreground: v.string(),

    destructive: v.string(),
    destructive_foreground: v.string(),

    muted: v.string(),
    muted_foreground: v.string(),
})

export function palletSchema() {
    return v.object({
        id: v.string(),
        name: v.string(),
        colors: v.record(v.string(), v.string()),
        tokens: tokens,
        extras: v.record(v.string(), v.any()),
    })
}
