import { style }       from '@vanilla-extract/css'
import { globalStyle } from '@vanilla-extract/css'

import { radii }       from '@serenity/theme/tokens'
import { effects }     from '@serenity/theme/tokens'
import { motion }      from '@serenity/theme/tokens'
import { media }       from '@serenity/theme/tokens'

import { scale }       from './variants.css.js'

const { slide, smooth, highlight } = motion.orbit
const hover = `${highlight}ms ease-out`
const unit = (value: number) => `calc(${value}px * ${scale})`

export const surface = style({
  selectors: {
    'button&': {
      position: 'absolute',
      insetBlockStart: 0,
      insetInlineEnd: 0,
      width: unit(80),
      height: unit(88),
      borderRadius: 0,
      border: 0,
      padding: 0,
      overflow: 'hidden',
      clipPath: `circle(${unit(49)} at ${unit(72)} ${unit(15)})`,
      WebkitTapHighlightColor: 'transparent',
    },
    'button&:is(:hover,:active,:focus-visible):not(:disabled)': {
      background: 'transparent',
      outline: 'none',
    },
  },
})
globalStyle(`${surface} > span`, { position: 'static' })

export const trail = style({
  position: 'absolute',
  inset: 0,
  width: '100%',
  height: '100%',
  pointerEvents: 'none',
  selectors: { ':root[data-orbit] &': { viewTransitionName: 'theme-stream' } },
  '@media': { [media.reducedMotion]: { display: 'none' } },
})

export const track = style({
  position: 'absolute',
  left: unit(23),
  top: unit(-34),
  width: unit(98),
  height: unit(98),
  borderRadius: radii.circle,
  isolation: 'isolate',
  overflow: 'hidden',
  pointerEvents: 'none',
  background: effects.orbit.dusk,
  '::before': {
    content: '""',
    position: 'absolute',
    inset: 0,
    background: effects.orbit.dawn,
    opacity: 0,
  },
  '::after': {
    content: '""',
    position: 'absolute',
    inset: 0,
    borderRadius: 'inherit',
  },
  selectors: {
    [`:root:not([data-orbit]) ${surface}[aria-pressed=true] &::before, :root[data-orbit=dark] &::before`]:
      { opacity: 1 },
    [`${surface}:is(:hover,:focus-visible) &`]: { filter: 'brightness(1.25) saturate(1.12)' },
    [`${surface}:is(:hover,:focus-visible) &::after`]: { boxShadow: effects.orbit.halo },
  },
  '@media': {
    [media.motion]: {
      transition: `filter ${hover}`,
      '::before': { transition: `opacity ${slide}ms ${smooth}` },
      '::after': { transition: `box-shadow ${hover}` },
    },
  },
})
