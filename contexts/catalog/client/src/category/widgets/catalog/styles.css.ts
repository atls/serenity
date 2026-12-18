import { style }      from '@vanilla-extract/css'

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
  padding: 'clamp(16px,4vw,54px) 20px',
  background: color.surface.page,
})
export const menu = style({
  display: 'block',
  margin: 'auto',
  maxWidth: 1140,
  padding: 28,
  borderRadius: radii.card,
  background: color.surface.base,
  columns: '230px 4',
  columnGap: 30,
})
export const group = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: 12,
  breakInside: 'avoid',
  marginBottom: 36,
})
export const heading = style({
  color: color.text.primary,
  ...typography.label.lg,
  marginBottom: 12,
})
export const entry = style({
  selectors: { 'a&': { color: color.text.body, ...typography.label.md } },
})
