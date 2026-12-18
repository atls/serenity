import { style }      from '@vanilla-extract/css'

import { color }      from '@serenity/theme/tokens'
import { typography } from '@serenity/theme/tokens'
import { radii }      from '@serenity/theme/tokens'

export const card = style({
  gap: 16,
  marginBottom: 24,
  background: color.surface.base,
  borderRadius: radii.card,
  padding: '16px 16px 28px',
  border: `1px solid ${color.border.default}`,
})
export const author = style({ flexGrow: 1, minWidth: 0, gap: 6 })
export const name = style({
  selectors: { 'a&': { color: color.text.title, ...typography.label.lg } },
})
export const works = style({
  display: 'grid',
  gap: 16,
  gridTemplateColumns: 'repeat(3,minmax(0,1fr))',
})
export const cover = style({
  display: 'block',
  width: '100%',
  aspectRatio: '1.85',
  backgroundPosition: 'center',
  backgroundSize: 'cover',
  borderRadius: radii.field,
})
