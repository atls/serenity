import { style }      from '@vanilla-extract/css'

import { color }      from '@serenity/theme/tokens'
import { typography } from '@serenity/theme/tokens'

export const stats = style({
  marginTop: 16,
  paddingTop: 16,
  borderTop: `1px solid ${color.border.default}`,
  gap: 12,
  ...typography.label.md,
})
export const person = style({ color: color.text.primary, ...typography.label.lg })
