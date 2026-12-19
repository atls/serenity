import { style }       from '@vanilla-extract/css'
import { globalStyle } from '@vanilla-extract/css'

import { color }       from '@serenity/theme/tokens'
import { spacing }     from '@serenity/theme/tokens'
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
