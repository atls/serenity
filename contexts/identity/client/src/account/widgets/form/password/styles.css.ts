import { style }       from '@vanilla-extract/css'
import { keyframes }   from '@vanilla-extract/css'
import { globalStyle } from '@vanilla-extract/css'

import { effects }     from '@serenity/theme/tokens'
import { motion }      from '@serenity/theme/tokens'
import { media }       from '@serenity/theme/tokens'
import { color }       from '@serenity/theme/tokens'
import { radii }       from '@serenity/theme/tokens'
const sweep = keyframes({
  from: { transform: 'translateX(-100%)' },
  to: { transform: 'translateX(100%)' },
})
const scatter = keyframes({
  from: { opacity: 1, transform: 'rotate(var(--angle)) translateX(0)' },
  to: { opacity: 0, transform: 'rotate(var(--angle)) translateX(var(--travel))' },
})
const impact = keyframes({
  from: { opacity: 1, transform: 'scale(.55)' },
  to: { opacity: 0, transform: 'scale(1.7)' },
})
const reduced = { [media.reducedMotion]: { animation: 'none', opacity: 0 } }
export const wrapper = style({ position: 'relative', width: '100%', isolation: 'isolate' })
export const outline = style({
  position: 'absolute',
  inset: 0,
  borderRadius: radii.field,
  pointerEvents: 'none',
  border: '2px solid currentColor',
  transition: `clip-path ${motion.strength.outline}ms ease,color ${motion.strength.color}ms`,
  overflow: 'hidden',
  selectors: {
    '&[data-level=weak]': { clipPath: 'inset(0 67% 0 0)', color: color.text.error },
    '&[data-level=medium]': { clipPath: 'inset(0 33% 0 0)', color: color.border.active },
    '&[data-level=strong]': { clipPath: 'inset(0)', color: color.text.success },
  },
  '@media': { [media.reducedMotion]: { transition: 'none' } },
})
export const beam = style({
  position: 'absolute',
  inset: 0,
  background: effects.strength.beam,
  animation: `${sweep} ${motion.strength.sweep}ms linear both`,
  '@media': reduced,
})
export const flash = style({
  position: 'absolute',
  right: -8,
  top: 'calc(50% - 9px)',
  borderRadius: radii.circle,
  width: 18,
  height: 18,
  background: effects.strength.flash,
  boxShadow: `0 0 20px 8px ${effects.strength.glow}`,
  pointerEvents: 'none',
  opacity: 0,
  animation: `${impact} ${motion.strength.flash}ms ${motion.strength.sweep}ms ease-out forwards`,
  '@media': reduced,
})
export const sparks = style({ position: 'absolute', top: '50%', right: 0, pointerEvents: 'none' })
globalStyle(`${sparks} > i`, {
  position: 'absolute',
  background: effects.strength.spark,
  height: 2,
  width: 'var(--size)',
  transformOrigin: 'left',
  borderRadius: radii.small,
  animation: `${scatter} ${motion.strength.sparks}ms ${motion.strength.sweep}ms ease-out forwards`,
  opacity: 0,
  boxShadow: `0 0 4px ${effects.strength.sparkGlow}`,
  '@media': reduced,
})
export const toggle = style({
  width: 36,
  height: 38,
  padding: 0,
  background: 'transparent',
  color: color.text.action,
})
export const status = style({
  position: 'absolute',
  height: 1,
  width: 1,
  clipPath: 'inset(50%)',
  overflow: 'hidden',
})
export const eye = style({
  width: 18,
  height: 14,
  display: 'inline-block',
  border: '2px solid currentColor',
  borderRadius: '75% 15%',
  transform: 'rotate(45deg)',
  position: 'relative',
  '::after': {
    content: '""',
    position: 'absolute',
    width: 6,
    height: 6,
    background: 'currentColor',
    borderRadius: radii.circle,
    left: 4,
    top: 2,
  },
})
