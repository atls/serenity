import { style }       from '@vanilla-extract/css'
import { globalStyle } from '@vanilla-extract/css'

import { radii }       from '@serenity/theme/tokens'
import { effects }     from '@serenity/theme/tokens'
import { motion }      from '@serenity/theme/tokens'
import { media }       from '@serenity/theme/tokens'
import { color }       from '@serenity/theme/tokens'

import { duration }    from './motion.js'
const icons = {
  moon: new URL('./assets/moon.png', import.meta.url),
  sun: new URL('./assets/sun.png', import.meta.url),
  day: new URL('./assets/day.svg', import.meta.url),
  night: new URL('./assets/night.svg', import.meta.url),
  dusk: new URL('./assets/dusk.svg', import.meta.url),
  dawn: new URL('./assets/dawn.svg', import.meta.url),
  glow: new URL('./assets/glow.svg', import.meta.url),
  plasma: new URL('./assets/plasma.svg', import.meta.url),
}
const drawing = (asset: URL) => `url("${asset.href}")`
const speed = `${duration * 0.45}ms ease-in-out`
const reduced = { [media.reducedMotion]: { transition: 'none' } }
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
    'button&:focus-visible': { outlineOffset: -3 },
  },
})
export const slider = style({
  selectors: { 'button&': { width: 88, height: 44, borderRadius: radii.pill } },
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
    'button&:hover': { filter: 'brightness(1.16)' },
  },
  '@media': {
    [media.reducedMotion]: { selectors: { 'button&': { transition: 'none' } } },
    [media.mobile]: {
      selectors: { 'button&': { width: 57, height: 64, clipPath: 'circle(50px at 49px 14px)' } },
    },
  },
})
export const track = style({
  position: 'absolute',
  inset: 0,
  display: 'block',
  pointerEvents: 'none',
  selectors: {
    [`${corner} &`]: {
      backgroundImage: drawing(icons.dusk),
      backgroundSize: 'cover',
      backgroundColor: effects.orbit.dusk,
    },
    [`${corner}[aria-pressed=true] &`]: {
      backgroundImage: drawing(icons.dawn),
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
const glyph = style({
  position: 'absolute',
  width: 20,
  height: 20,
  top: 12,
  background: color.text.body,
  maskSize: 'contain',
  maskRepeat: 'no-repeat',
  maskPosition: 'center',
  selectors: { [`${corner} &`]: { display: 'none' } },
})
export const day = style([
  glyph,
  {
    left: 12,
    maskImage: drawing(icons.day),
    selectors: { [`${slider}[aria-pressed=false] &`]: { background: color.surface['on-control'] } },
  },
])
export const night = style([
  glyph,
  {
    right: 12,
    maskImage: drawing(icons.night),
    selectors: { [`${slider}[aria-pressed=true] &`]: { background: color.surface['on-control'] } },
  },
])
const planet = style({
  position: 'absolute',
  width: '56%',
  aspectRatio: '1',
  top: '40%',
  left: '56%',
  borderRadius: radii.circle,
  backgroundSize: 'contain',
  backgroundPosition: 'center',
  backgroundRepeat: 'no-repeat',
  transition: `transform ${speed},opacity ${speed}`,
  transform: 'translate(-50%,-50%)',
  selectors: { [`${slider} &`]: { display: 'none' } },
  '@media': reduced,
})
export const moon = style([
  planet,
  {
    backgroundImage: drawing(icons.moon),
    boxShadow: `0 0 20px 6px ${effects.orbit.moonGlow}`,
    selectors: {
      [`${corner}[aria-pressed=true] &`]: {
        transform: 'translate(-135%,45%) scale(.52)',
        opacity: 0,
      },
    },
    '::before': {
      content: '""',
      position: 'absolute',
      inset: '-75%',
      background: `center/contain no-repeat ${drawing(icons.glow)}`,
      mixBlendMode: 'screen',
      opacity: 0.4,
    },
  },
])
export const sun = style([
  planet,
  {
    backgroundImage: drawing(icons.sun),
    backgroundColor: effects.orbit.sun,
    boxShadow: `0 0 18px 8px ${effects.orbit.sunGlow}`,
    selectors: {
      [`${corner}[aria-pressed=false] &`]: {
        transform: 'translate(40%,-150%) scale(.52)',
        opacity: 0,
      },
    },
    '::before': {
      content: '""',
      position: 'absolute',
      inset: '-55%',
      background: `center/contain no-repeat ${drawing(icons.plasma)}`,
      mixBlendMode: 'screen',
    },
  },
])
export const layer = style({
  position: 'fixed',
  top: 0,
  left: 0,
  width: '100%',
  height: 160,
  pointerEvents: 'none',
  zIndex: 100,
})
globalStyle(`${corner} ${track}::before`, { display: 'none' })
globalStyle(`${slider}[aria-pressed=true] ${track}::before`, { transform: 'translateX(44px)' })
globalStyle(`${surface} > span`, { position: 'static' })
