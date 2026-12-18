import { style }   from '@vanilla-extract/css'

import { spacing } from '@serenity/theme/tokens'
import { color }   from '@serenity/theme/tokens'

export const list = style({ gap: spacing.g18, overflowWrap: 'anywhere' })
export const row = style({ gap: spacing.g12, gridTemplateColumns: 'minmax(110px,26%) 1fr' })
export const title = style({ color: color.text.body })
export const value = style({ color: color.text.primary })
