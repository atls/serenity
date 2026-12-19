import { style }      from '@vanilla-extract/css'

import { spacing }    from '@serenity/theme/tokens'
import { color }      from '@serenity/theme/tokens'
import { typography } from '@serenity/theme/tokens'

export const stats = style({
  marginTop: spacing.g16,
  paddingTop: spacing.g16,
  borderTop: `1px solid ${color.border.default}`,
  gap: spacing.g12,
  ...typography.label.md,
})
export const person = style({ color: color.text.primary, ...typography.label.lg })
