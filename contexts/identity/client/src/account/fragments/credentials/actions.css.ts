import { style }      from '@vanilla-extract/css'

import { color }      from '@serenity/theme/tokens'
import { media }      from '@serenity/theme/tokens'
import { radii }      from '@serenity/theme/tokens'
import { spacing }    from '@serenity/theme/tokens'
import { typography } from '@serenity/theme/tokens'

export const actions = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: spacing.g12,
  marginTop: spacing.g8,
})
export const primary = style({
  selectors: { 'a&': { display: 'inline-flex', alignItems: 'center', justifyContent: 'center' } },
  minWidth: 117,
  minHeight: 56,
  borderRadius: radii.field,
  padding: `0 ${spacing.g24}`,
  ...typography.control.action,
  '@media': {
    [media.compact]: {
      minWidth: 'max-content',
      paddingInline: spacing.g12,
      selectors: { 'button&:not(:only-child)': { flexBasis: 120 } },
    },
  },
})
export const outline = style([
  primary,
  {
    display: 'inline-flex',
    justifyContent: 'center',
    alignItems: 'center',
    border: `1px solid ${color.border.control}`,
    padding: `0 ${spacing.g20}`,
    '@media': {
      [media.compact]: { padding: `0 ${spacing.g10}`, flexBasis: 196 },
    },
  },
])
