import { style }      from '@vanilla-extract/css'

import { color }      from '@serenity/theme/tokens'
import { typography } from '@serenity/theme/tokens'
import { radii }      from '@serenity/theme/tokens'

export const list = style({
  background: color.surface.base,
  borderRadius: radii.card,
  paddingInline: 'clamp(16px,2vw,24px)',
})
export const row = style({
  paddingBlock: 16,
  gap: 6,
  borderBottom: `1px solid ${color.border.default}`,
})
export const line = style({
  justifyContent: 'space-between',
  gap: 12,
  alignItems: 'baseline',
  flexWrap: 'wrap',
})
export const name = style({
  selectors: { 'a&': { ...typography.label.lg, color: color.text.title } },
})
export const pages = style({ minHeight: 56, alignItems: 'center', flexWrap: 'wrap', gap: 6 })
export const page = style({ minWidth: 36, minHeight: 36, borderRadius: radii.extra })
export const range = style({ marginRight: 'auto', ...typography.label.md })
