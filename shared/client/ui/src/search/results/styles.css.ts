import { style }      from '@vanilla-extract/css'

import { spacing }    from '@serenity/theme/tokens'
import { typography } from '@serenity/theme/tokens'

export const area = style({ gap: spacing.g16, minWidth: 0 })
export const row = style({
  gap: spacing.g24,
  alignItems: 'baseline',
  marginBottom: spacing.g8,
  ...typography.heading.md,
})
