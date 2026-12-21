import { globalStyle } from '@vanilla-extract/css'

import { media }       from '@serenity/theme/tokens'
import { motion }      from '@serenity/theme/tokens'

import { expand }      from './keyframes.css.js'

globalStyle(':root[data-orbit]::view-transition-new(root)', {
  '@media': {
    [media.motion]: {
      animation: `${expand} ${motion.orbit.duration - motion.orbit.revealAt}ms ${motion.orbit.easing} both`,
    },
  },
})
