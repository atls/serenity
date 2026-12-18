import { style }       from '@vanilla-extract/css'
import { globalStyle } from '@vanilla-extract/css'

import { color }       from '@serenity/theme/tokens'
import { radii }       from '@serenity/theme/tokens'
import { spacing }     from '@serenity/theme/tokens'
import { typography }  from '@serenity/theme/tokens'
import { media }       from '@serenity/theme/tokens'

export const strip = style({
  width: '100%',
  gap: spacing.g8,
  overflowX: 'auto',
  scrollSnapType: 'x mandatory',
  overscrollBehaviorInline: 'contain',
  paddingBlock: spacing.g6,
})
export const tile = style({
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  flex: '0 0 34%',
  height: 140,
  minWidth: 0,
  padding: 0,
  scrollSnapAlign: 'start',
  borderRadius: radii.menu,
  overflow: 'hidden',
  selectors: { 'button&:focus-visible': { outlineOffset: -3 } },
  '@media': { [media.mobile]: { flexBasis: '72%', height: 122 } },
})
export const overlay = style({
  position: 'fixed',
  inset: 0,
  zIndex: 1100,
  background: `color-mix(in srgb, ${color.surface.mask} 86%, transparent)`,
  alignItems: 'center',
  justifyContent: 'center',
  gap: spacing.g8,
  padding: spacing.g12,
  touchAction: 'pan-y pinch-zoom',
})
globalStyle(`body:has(.${overlay})`, { overflow: 'hidden' })
export const photo = style({
  width: 'min(100%, 1120px)',
  height: 'calc(100dvh - 144px)',
  backgroundSize: 'contain',
  backgroundPosition: 'center',
  backgroundRepeat: 'no-repeat',
})
export const control = style({
  width: 44,
  height: 44,
  borderRadius: radii.circle,
  padding: 0,
  flexShrink: 0,
  ...typography.heading.md,
})
export const close = style([
  control,
  { position: 'absolute', right: spacing.g16, top: spacing.g16 },
])
export const toolbar = style({
  position: 'absolute',
  bottom: spacing.g12,
  justifyContent: 'center',
  alignItems: 'center',
  gap: spacing.g16,
  width: '100%',
  paddingInline: spacing.g16,
})
export const caption = style({
  ...typography.label.md,
  color: color.surface['on-control'],
  background: color.surface.control,
  borderRadius: radii.pill,
  padding: spacing.g12,
  whiteSpace: 'nowrap',
  textOverflow: 'ellipsis',
  overflow: 'hidden',
})
