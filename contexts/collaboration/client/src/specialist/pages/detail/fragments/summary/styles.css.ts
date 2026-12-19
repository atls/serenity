import { style }   from '@vanilla-extract/css'

import { spacing } from '@serenity/theme/tokens'
import { color }   from '@serenity/theme/tokens'

export const surface = style({ width: '100%', background: color.surface.base })
export const header = style({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: spacing.g20,
})
export const stats = style({
  alignItems: 'center',
  flexWrap: 'wrap',
  gap: spacing.g28,
  paddingBottom: 0,
})
export const description = style({ gap: spacing.g16 })
