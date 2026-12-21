import { style }       from '@vanilla-extract/css'
import { globalStyle } from '@vanilla-extract/css'

import { radii }       from '@serenity/theme/tokens'
import { effects }     from '@serenity/theme/tokens'
import { motion }      from '@serenity/theme/tokens'
import { media }       from '@serenity/theme/tokens'
import { color }       from '@serenity/theme/tokens'

import { expand }      from './keyframes.css.js'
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
export const speed = `${motion.orbit.slide}ms ${motion.orbit.easing}`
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
export const track = style({
  position: 'absolute',
  inset: 0,
  display: 'block',
  pointerEvents: 'none',
  selectors: {
    [`${corner} &`]: {
      backgroundImage: icons.dusk,
      backgroundSize: 'cover',
      backgroundColor: effects.orbit.dusk,
    },
    [`${corner}[aria-pressed=true] &`]: {
      backgroundImage: icons.dawn,
      backgroundColor: effects.orbit.dawn,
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
globalStyle(`${slider}[aria-pressed=true] ${track}::before`, { transform: 'translateX(44px)' })
globalStyle(`${surface} > span`, { position: 'static' })

globalStyle(':root[data-orbit]::view-transition-new(root)', {
  '@media': {
    [media.motion]: {
      animation: `${expand} ${motion.orbit.duration - motion.orbit.revealAt}ms ${motion.orbit.easing} both`,
    },
  },
})
