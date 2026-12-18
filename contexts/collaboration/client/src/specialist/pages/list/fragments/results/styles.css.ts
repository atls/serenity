import { style }      from '@vanilla-extract/css'

import { spacing }    from '@serenity/theme/tokens'
import { color }      from '@serenity/theme/tokens'
import { typography } from '@serenity/theme/tokens'
import { radii }      from '@serenity/theme/tokens'

export const card = style({
  gap: spacing.g16,
  marginBottom: spacing.g24,
  background: color.surface.base,
  borderRadius: radii.card,
  padding: `${spacing.g16} ${spacing.g16} ${spacing.g28}`,
  border: `1px solid ${color.border.default}`,
})
export const author = style({ flexGrow: 1, minWidth: 0, gap: spacing.g6 })
export const name = style({
  selectors: { 'a&': { color: color.text.title, ...typography.label.lg } },
})
export const works = style({
  display: 'grid',
  gap: spacing.g16,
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
