import { style }       from '@vanilla-extract/css'
import { globalStyle } from '@vanilla-extract/css'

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
  ...typography.label.lg,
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
      '(max-width:390px)': { padding: `0 ${spacing.g10}`, minWidth: 0, ...typography.label.md },
    },
  },
])
export const recover = style({
  position: 'absolute',
  right: 20,
  top: '50%',
  transform: 'translateY(-50%)',
  whiteSpace: 'nowrap',
  ...typography.label.md,
  textDecoration: 'underline',
})
export const notify = style({ color: color.text.error, ...typography.label.md })
export const alternate = style({
  textAlign: 'center',
  marginTop: spacing.g20,
  ...typography.label.md,
})
globalStyle(`.${fields} input`, { minWidth: 0 })

export const address = style({ width: '100%', display: 'grid', gap: spacing.g10 })
export const caption = style({ ...typography.label.md, color: color.text.primary })
export const parts = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0,1fr) 32px minmax(0,1fr)',
  alignItems: 'center',
  background: color.surface.field,
  borderRadius: radii.field,
  boxShadow: `inset 0 0 0 1px ${color.border.control}`,
  ':focus-within': { boxShadow: `inset 0 0 0 2px ${color.border.active}` },
})
export const segment = style({ width: '100%', minWidth: 0 })
export const divider = style({
  display: 'grid',
  textAlign: 'center',
  height: 32,
  width: 32,
  borderRadius: radii.chip,
  background: color.surface.selection,
  color: color.text.action,
  ...typography.label.lg,
  placeItems: 'center',
})
