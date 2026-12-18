import { style }      from '@vanilla-extract/css'

import { spacing }    from '@serenity/theme/tokens'
import { color }      from '@serenity/theme/tokens'
import { typography } from '@serenity/theme/tokens'

export const details = style({ display: 'flex', flexDirection: 'column', gap: spacing.g20 })
export const summary = style({
  display: 'flex',
  gap: spacing.g12,
  alignItems: 'center',
  flexWrap: 'wrap',
  ...typography.label.md,
})
export const description = style({ whiteSpace: 'pre-line' })
export const subtitle = style({
  paddingTop: spacing.g20,
  borderTop: `1px solid ${color.border.default}`,
  color: color.text.primary,
  ...typography.heading.md,
})
export const pictures = style({ display: 'flex', overflowX: 'auto', gap: spacing.g12 })
export const image = style({ width: 200, height: 144, objectFit: 'cover', flexShrink: 0 })

export const facts = style({
  gridTemplateColumns: 'minmax(110px,26%) 1fr',
  rowGap: spacing.g18,
  columnGap: spacing.g12,
  overflowWrap: 'anywhere',
})
