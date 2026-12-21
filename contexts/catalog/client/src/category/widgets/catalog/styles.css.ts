import { style }      from '@vanilla-extract/css'

import { spacing }    from '@serenity/theme/tokens'
import { color }      from '@serenity/theme/tokens'
import { typography } from '@serenity/theme/tokens'
import { radii }      from '@serenity/theme/tokens'

export const layer = style({
  position: 'fixed',
  display: 'block',
  inset: '56px 0 0',
  zIndex: 12,
  overflowY: 'auto',
  overscrollBehavior: 'contain',
  padding: `clamp(${spacing.g16},4vw,54px) ${spacing.g20}`,
  background: color.surface.page,
})
export const menu = style({
  display: 'block',
  margin: 'auto',
  maxWidth: 1140,
  padding: spacing.g28,
  borderRadius: radii.card,
  background: color.surface.base,
  columns: '230px 4',
  columnGap: 30,
})
export const feedback = style({
  alignItems: 'center',
  textAlign: 'center',
  marginInline: 'auto',
  maxWidth: 1140,
  gap: spacing.g16,
  padding: spacing.g28,
  borderRadius: radii.card,
  background: color.surface.base,
  color: color.text.body,
  ...typography.body.md,
})
export const group = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: spacing.g12,
  breakInside: 'avoid',
  marginBottom: spacing.g36,
})
export const heading = style({
  color: color.text.primary,
  ...typography.label.lg,
  marginBottom: spacing.g12,
})
export const entry = style({
  selectors: { 'a&': { color: color.text.body, ...typography.label.md } },
})
