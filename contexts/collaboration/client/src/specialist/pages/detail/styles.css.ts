import { style }      from '@vanilla-extract/css'

import { spacing }    from '@serenity/theme/tokens'
import { color }      from '@serenity/theme/tokens'
import { typography } from '@serenity/theme/tokens'
import { radii }      from '@serenity/theme/tokens'

export const surface = style({ width: '100%', background: color.surface.base })
export const width = style({
  width: `min(1120px,100% - ${spacing.g48})`,
  marginInline: 'auto',
  paddingBlock: spacing.g40,
  overflowWrap: 'anywhere',
  color: color.text.body,
  ...typography.body.md,
})
export const content = style([width, { paddingTop: 0, minWidth: 0 }])
export const header = style({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: spacing.g20,
})
export const stats = style({
  alignItems: 'center',
  flexWrap: 'wrap',
  gap: spacing.g28,
  paddingBottom: 0,
})
export const about = style({
  maxWidth: 820,
  gap: spacing.g24,
  whiteSpace: 'pre-line',
  paddingBlock: spacing.g32,
  borderTop: `1px solid ${color.border.default}`,
})
export const more = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit,minmax(160px,1fr))',
  gap: spacing.g16,
})
export const strip = style({
  gap: spacing.g24,
  overflowX: 'auto',
  scrollSnapType: 'x proximity',
  paddingBlock: spacing.g24,
})
export const tile = style({
  padding: 0,
  flex: '0 0 min(82%,420px)',
  scrollSnapAlign: 'start',
  color: color.text.body,
  textAlign: 'left',
  background: 'transparent',
})
export const photo = style({
  width: '100%',
  aspectRatio: '4/3',
  borderRadius: radii.field,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  marginBottom: spacing.g10,
})
