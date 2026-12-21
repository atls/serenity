import { globalStyle } from '@vanilla-extract/css'

import { motion }      from '@serenity/theme/tokens'

import { expand }      from './keyframes.css.js'
import { dissolve }    from './keyframes.css.js'

const { brand, duration, smooth, revealAt } = motion.orbit
const layer = (name: string, part: string) => `:root[data-orbit]::view-transition-${part}(${name})`

globalStyle(':root[data-orbit]::view-transition', { pointerEvents: 'none' })
globalStyle(layer('root', 'old'), { animation: 'none', mixBlendMode: 'normal' })
globalStyle(layer('root', 'new'), {
  mixBlendMode: 'normal',
  animation: `${expand} ${duration - revealAt}ms ${smooth} both`,
})

globalStyle(layer('theme-stream', 'old'), { animation: 'none', opacity: 0 })
globalStyle(layer('theme-stream', 'new'), { animation: 'none' })
const blend = `${dissolve} ${brand.duration}ms ${smooth} ${brand.delay - revealAt}ms both`
globalStyle(layer('theme-brand', 'old'), { animation: `${blend} reverse` })
globalStyle(layer('theme-brand', 'new'), { animation: blend })
