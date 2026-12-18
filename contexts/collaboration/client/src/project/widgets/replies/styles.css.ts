import { style }      from '@vanilla-extract/css'

import { spacing }    from '@serenity/theme/tokens'
import { color }      from '@serenity/theme/tokens'
import { typography } from '@serenity/theme/tokens'

export const call = style({
  display: 'flex',
  flexDirection: 'column',
  gap: spacing.g28,
  marginTop: spacing.g28,
  paddingBlock: spacing.g28,
  borderTop: `1px solid ${color.border.default}`,
  ...typography.body.md,
})
export const choices = style({ flexWrap: 'wrap', gap: spacing.g16, alignItems: 'center' })
