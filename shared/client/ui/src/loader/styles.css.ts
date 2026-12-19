import { style }  from '@vanilla-extract/css'

import { media }  from '@serenity/theme/tokens'

import { width }  from './geometry.js'
import { height } from './geometry.js'

export const surface = style({
  width,
  height,
  display: 'block',
  pointerEvents: 'none',
  selectors: { '&:not([data-ready])': { display: 'none' } },
  '@media': { [media.reducedMotion]: { display: 'none' } },
})
