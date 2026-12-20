import { style }       from '@vanilla-extract/css'
import { globalStyle } from '@vanilla-extract/css'

import { media }       from '@serenity/theme/tokens'
import { spacing }     from '@serenity/theme/tokens'
import { color }       from '@serenity/theme/tokens'
import { typography }  from '@serenity/theme/tokens'
import { radii }       from '@serenity/theme/tokens'
export const fields = style({ width: '100%' })
globalStyle(`.${fields} form`, { display: 'flex', flexDirection: 'column', gap: spacing.g24 })
globalStyle(`.${fields} form > :where(div,fieldset)`, {
  display: 'flex',
  flexDirection: 'column',
  gap: spacing.g24,
  margin: 0,
  padding: 0,
  border: 0,
})
export const group = style({
  display: 'flex',
  gap: spacing.g24,
  flexDirection: 'column',
  width: '100%',
})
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
export const wrapper = style({ position: 'relative', width: '100%' })
export const recover = style({
  position: 'absolute',
  right: spacing.g20,
  top: '50%',
  transform: 'translateY(-50%)',
  whiteSpace: 'nowrap',
  ...typography.control.link,
  textDecoration: 'underline',
})
export const notify = style({ color: color.text.error, ...typography.label.md })
export const alternate = style({
  textAlign: 'center',
  marginTop: spacing.g20,
  ...typography.label.md,
})
globalStyle(`.${fields} input`, { minWidth: 0 })
