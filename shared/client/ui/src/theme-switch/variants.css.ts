import { style }     from '@vanilla-extract/css'
import { createVar } from '@vanilla-extract/css'

import { color }     from '@serenity/theme/tokens'
import { media }     from '@serenity/theme/tokens'
import { motion }    from '@serenity/theme/tokens'
import { radii }     from '@serenity/theme/tokens'

export const slider = style({
  selectors: {
    'button&': { width: 88, height: 44, borderRadius: radii.pill },
    'button&:hover:not(:disabled)': { backgroundColor: color.surface.divider },
    'button&:focus-visible:not(:disabled)': { backgroundColor: color.surface.selection },
  },
})
const size = createVar()
const geometry = (scale: number) => ({
  vars: { [size]: String(scale) },
})
export const corner = style({
  ...geometry(1.1),
  selectors: {
    'button&&': {
      position: 'absolute',
      top: 0,
      right: 0,
      width: `calc(80px * ${size})`,
      height: `calc(88px * ${size})`,
      borderRadius: 0,
      background: 'transparent',
      clipPath: `circle(calc(49px * ${size}) at 90% 17.04545%)`,
      transition: `filter ${motion.orbit.highlight}ms ease-out`,
    },
    'button&:is(:hover,:active,:focus-visible):not(:disabled)': { background: 'transparent' },
    'button&:hover': { filter: 'brightness(1.16)' },
  },
  '@media': {
    [media.reducedMotion]: { selectors: { 'button&&': { transition: 'none' } } },
    [media.mobile]: geometry(1),
  },
})
export const compact = style([
  corner,
  {
    ...geometry(0.85),
    '@media': {
      [media.navigation]: geometry(0.7),
    },
  },
])
