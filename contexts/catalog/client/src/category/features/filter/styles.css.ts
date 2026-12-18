import { style }      from '@vanilla-extract/css'

import { color }      from '@serenity/theme/tokens'
import { typography } from '@serenity/theme/tokens'
import { radii }      from '@serenity/theme/tokens'

export const heading = style({
  display: 'block',
  margin: '10px 0 27px',
  color: color.text.primary,
  ...typography.label.lg,
})
export const panel = style({
  border: `1px solid ${color.border.default}`,
  borderRadius: radii.field,
  background: color.surface.base,
  padding: 12,
})
const base = style({
  selectors: {
    'button&': {
      minHeight: 36,
      whiteSpace: 'normal',
      width: '100%',
      justifyContent: 'flex-start',
      textAlign: 'left',
      color: color.text.body,
      padding: '6px 12px',
      ...typography.body.md,
    },
    'button&[aria-expanded=true],button&[aria-pressed=true]': {
      color: color.text.primary,
      ...typography.label.lg,
    },
  },
})
export const toggle = style([
  base,
  {
    paddingBlock: 14,
    gap: 10,
    '::after': { content: '"+"', marginLeft: 'auto' },
    selectors: { '&[aria-expanded=true]::after': { content: '"−"' } },
  },
])
export const choice = style([base, { selectors: { 'button&': { ...typography.label.md } } }])
export const mark = style({
  marginRight: 10,
  opacity: 0.4,
  selectors: { 'button[aria-pressed=true] &': { opacity: 1 } },
})
