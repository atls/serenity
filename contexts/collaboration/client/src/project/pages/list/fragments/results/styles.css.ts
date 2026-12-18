import { style }      from '@vanilla-extract/css'

import { spacing }    from '@serenity/theme/tokens'
import { color }      from '@serenity/theme/tokens'
import { typography } from '@serenity/theme/tokens'
import { radii }      from '@serenity/theme/tokens'

export const list = style({
  background: color.surface.base,
  borderRadius: radii.card,
  paddingInline: `clamp(${spacing.g16},2vw,${spacing.g24})`,
})
export const row = style({
  paddingBlock: spacing.g16,
  gap: spacing.g6,
  borderBottom: `1px solid ${color.border.default}`,
})
export const line = style({
  justifyContent: 'space-between',
  gap: spacing.g12,
  alignItems: 'baseline',
  flexWrap: 'wrap',
})
export const name = style({
  selectors: { 'a&': { ...typography.label.lg, color: color.text.title } },
})
export const pages = style({
  minHeight: 56,
  alignItems: 'center',
  flexWrap: 'wrap',
  gap: spacing.g6,
})
export const page = style({ minWidth: 36, minHeight: 36, borderRadius: radii.extra })
export const range = style({ marginRight: 'auto', ...typography.label.md })
