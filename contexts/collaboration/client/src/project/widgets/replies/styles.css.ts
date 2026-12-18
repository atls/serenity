import { style }      from '@vanilla-extract/css'

import { color }      from '@serenity/theme/tokens'
import { typography } from '@serenity/theme/tokens'

export const call = style({
  display: 'flex',
  flexDirection: 'column',
  gap: 28,
  marginTop: 28,
  paddingBlock: 28,
  borderTop: `1px solid ${color.border.default}`,
  ...typography.body.md,
})
export const choices = style({ flexWrap: 'wrap', gap: 16, alignItems: 'center' })
