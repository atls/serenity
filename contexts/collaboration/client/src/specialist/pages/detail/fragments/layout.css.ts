import { style }      from '@vanilla-extract/css'

import { spacing }    from '@serenity/theme/tokens'
import { color }      from '@serenity/theme/tokens'
import { typography } from '@serenity/theme/tokens'

export const width = style({
  width: `min(1120px,100% - ${spacing.g48})`,
  marginInline: 'auto',
  paddingBlock: spacing.g40,
  overflowWrap: 'anywhere',
  color: color.text.body,
  ...typography.body.md,
})
export const content = style([width, { paddingTop: 0, minWidth: 0 }])

export const section = style({
  maxWidth: 820,
  gap: spacing.g24,
  whiteSpace: 'pre-line',
  paddingBlock: spacing.g32,
  borderTop: `1px solid ${color.border.default}`,
})
