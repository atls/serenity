import { style }       from '@vanilla-extract/css'
import { globalStyle } from '@vanilla-extract/css'

import { radii }       from '@serenity/theme/tokens'
import { effects }     from '@serenity/theme/tokens'
import { motion }      from '@serenity/theme/tokens'
import { media }       from '@serenity/theme/tokens'
import { color }       from '@serenity/theme/tokens'

import { corner }      from './variants.css.js'
import { slider }      from './variants.css.js'

const drawing = (asset: URL) => `url("${asset.href}")`
export const icons = {
  moon: drawing(new URL('./assets/moon.png', import.meta.url)),
  sun: drawing(new URL('./assets/sun.png', import.meta.url)),
  day: drawing(new URL('./assets/day.svg', import.meta.url)),
  night: drawing(new URL('./assets/night.svg', import.meta.url)),
  dusk: drawing(new URL('./assets/dusk.svg', import.meta.url)),
  dawn: drawing(new URL('./assets/dawn.svg', import.meta.url)),
  glow: drawing(new URL('./assets/glow.svg', import.meta.url)),
  plasma: drawing(new URL('./assets/plasma.svg', import.meta.url)),
}
export const speed = `${motion.orbit.slide}ms ${motion.orbit.smooth}`
export const reduced = { [media.reducedMotion]: { transition: 'none' } }
export const surface = style({
  selectors: {
    'button&': {
      position: 'relative',
      display: 'inline-flex',
      overflow: 'hidden',
      border: 0,
      padding: 0,
      flexShrink: 0,
      background: color.surface.selection,
      color: color.text.primary,
    },
    'button&:focus-visible:not(:disabled)': { outlineOffset: -3 },
  },
})
export const track = style({
  position: 'absolute',
  inset: 0,
  display: 'block',
  isolation: 'isolate',
  pointerEvents: 'none',
  selectors: {
    [`${corner} &`]: {
      backgroundImage: icons.dusk,
      backgroundSize: 'cover',
      backgroundColor: effects.orbit.dusk,
    },
  },
  '::before': {
    content: '""',
    position: 'absolute',
    width: 40,
    height: 40,
    top: 2,
    left: 2,
    borderRadius: radii.circle,
    backgroundColor: color.surface.control,
    transition: `transform ${speed}`,
  },
})
globalStyle(`${track}::before`, { '@media': reduced })
globalStyle(`${corner} ${track}::before`, { display: 'none' })
globalStyle(`:root[data-orbit] ${corner}`, { viewTransitionName: 'theme-orbit' })
globalStyle(`${corner} ${track}::after`, {
  content: '""',
  position: 'absolute',
  inset: 0,
  zIndex: -1,
  background: `${effects.orbit.dawn} ${icons.dawn} center / cover`,
  opacity: 0,
  transition: `opacity ${speed}`,
  '@media': reduced,
})
globalStyle(`${corner}[aria-pressed=true] ${track}::after`, { opacity: 1 })
globalStyle(`${slider}[aria-pressed=true] ${track}::before`, { transform: 'translateX(44px)' })
globalStyle(`${surface} > span`, { position: 'static' })
