import { globalStyle } from '@vanilla-extract/css'

import { media }       from '@serenity/theme/tokens'
import { motion }      from '@serenity/theme/tokens'

import { expand }      from './keyframes.css.js'

globalStyle(':root[data-orbit]::view-transition', { pointerEvents: 'none' })
globalStyle(':root[data-orbit]::view-transition-old(root)', {
  animation: 'none',
  mixBlendMode: 'normal',
})
globalStyle(':root[data-orbit]::view-transition-new(root)', {
  '@media': {
    [media.motion]: {
      mixBlendMode: 'normal',
      animation: `${expand} ${motion.orbit.duration}ms linear both`,
    },
  },
})

globalStyle(
  ':root[data-orbit]::view-transition-group(theme-orbit), :root[data-orbit]::view-transition-group(theme-stream)',
  {
    animationDuration: `${motion.orbit.duration}ms`,
  }
)
globalStyle(
  ':root[data-orbit]::view-transition-old(theme-orbit), :root[data-orbit]::view-transition-old(theme-stream)',
  {
    animation: 'none',
    opacity: 0,
  }
)
globalStyle(
  ':root[data-orbit]::view-transition-new(theme-orbit), :root[data-orbit]::view-transition-new(theme-stream)',
  {
    animation: 'none',
  }
)
