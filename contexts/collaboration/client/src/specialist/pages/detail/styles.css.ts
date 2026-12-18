import { style }      from '@vanilla-extract/css'

import { color }      from '@serenity/theme/tokens'
import { typography } from '@serenity/theme/tokens'
import { radii }      from '@serenity/theme/tokens'

export const surface = style({ width: '100%', background: color.surface.base })
export const width = style({
  width: 'min(1120px,100% - 48px)',
  marginInline: 'auto',
  paddingBlock: 40,
  overflowWrap: 'anywhere',
  color: color.text.body,
  ...typography.body.md,
})
export const header = style({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: 20,
})
export const stats = style({ alignItems: 'center', flexWrap: 'wrap', gap: 28, paddingBottom: 36 })
export const about = style({
  maxWidth: 820,
  gap: 24,
  whiteSpace: 'pre-line',
  paddingBlock: 32,
  borderTop: `1px solid ${color.border.default}`,
})
export const more = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit,minmax(160px,1fr))',
  gap: 16,
})
export const strip = style({
  gap: 24,
  overflowX: 'auto',
  scrollSnapType: 'x proximity',
  paddingBlock: 24,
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
  marginBottom: 10,
})
