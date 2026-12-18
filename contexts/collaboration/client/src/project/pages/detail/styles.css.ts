import { style }      from '@vanilla-extract/css'

import { color }      from '@serenity/theme/tokens'
import { typography } from '@serenity/theme/tokens'

export const details = style({ display: 'flex', flexDirection: 'column', gap: 20 })
export const summary = style({
  display: 'flex',
  gap: 12,
  alignItems: 'center',
  flexWrap: 'wrap',
  ...typography.label.md,
})
export const description = style({ whiteSpace: 'pre-line' })
export const subtitle = style({
  paddingTop: 20,
  borderTop: `1px solid ${color.border.default}`,
  color: color.text.primary,
  ...typography.heading.md,
})
export const pictures = style({ display: 'flex', overflowX: 'auto', gap: 12 })
export const image = style({ width: 200, height: 144, objectFit: 'cover', flexShrink: 0 })
