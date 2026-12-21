import { style }  from '@vanilla-extract/css'

import { color }  from '@serenity/theme/tokens'
import { media }  from '@serenity/theme/tokens'
import { motion } from '@serenity/theme/tokens'
import { radii }  from '@serenity/theme/tokens'

export const slider = style({
  selectors: {
    'button&': { width: 88, height: 44, borderRadius: radii.pill },
    'button&:hover:not(:disabled)': { backgroundColor: color.surface.divider },
    'button&:focus-visible:not(:disabled)': { backgroundColor: color.surface.selection },
  },
})
export const corner = style({
  selectors: {
    'button&': {
      position: 'absolute',
      top: 0,
      right: 0,
      width: 84,
      height: 94,
      borderRadius: 0,
      background: 'transparent',
      clipPath: 'circle(74px at 72px 23px)',
      transition: `filter ${motion.orbit.highlight}ms`,
    },
    'button&:is(:hover,:active,:focus-visible):not(:disabled)': { background: 'transparent' },
    'button&:hover': { filter: 'brightness(1.16)' },
  },
  '@media': {
    [media.reducedMotion]: { selectors: { 'button&': { transition: 'none' } } },
    [media.mobile]: {
      selectors: { 'button&': { width: 57, height: 64, clipPath: 'circle(50px at 49px 14px)' } },
    },
  },
})
export const compact = style([
  corner,
  {
    selectors: {
      'button&&': { width: 68, height: 75, clipPath: 'circle(59px at 68px 11px)' },
    },
    '@media': {
      [media.navigation]: {
        selectors: {
          'button&&': { width: 56, height: 56, clipPath: 'circle(49px at 56px 9px)' },
        },
      },
    },
  },
])
