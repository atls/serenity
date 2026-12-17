import { style }       from '@vanilla-extract/css'
import { keyframes }   from '@vanilla-extract/css'
import { globalStyle } from '@vanilla-extract/css'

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
const reduced = { '(prefers-reduced-motion: reduce)': { animation: 'none', opacity: 0 } }
export const wrapper = style({ position: 'relative', width: '100%', isolation: 'isolate' })
export const outline = style({
  position: 'absolute',
  inset: 0,
  borderRadius: radii.field,
  pointerEvents: 'none',
  border: '2px solid currentColor',
  transition: 'clip-path 220ms ease,color 180ms',
  overflow: 'hidden',
  selectors: {
    '&[data-level=weak]': { clipPath: 'inset(0 67% 0 0)', color: color.text.error },
    '&[data-level=medium]': { clipPath: 'inset(0 33% 0 0)', color: color.border.active },
    '&[data-level=strong]': { clipPath: 'inset(0)', color: color.text.success },
  },
  '@media': { '(prefers-reduced-motion: reduce)': { transition: 'none' } },
})
export const beam = style({
  position: 'absolute',
  inset: 0,
  background:
    'linear-gradient(108deg,transparent 37%,#20dc9060 48%,#edfff8 50%,#20dc9077 52%,transparent 63%)',
  animation: `${sweep} 375ms linear both`,
  '@media': reduced,
})
export const flash = style({
  position: 'absolute',
  right: -8,
  top: 'calc(50% - 9px)',
  borderRadius: '50%',
  width: 18,
  height: 18,
  background: '#dcffef',
  boxShadow: '0 0 20px 8px #21e794',
  pointerEvents: 'none',
  opacity: 0,
  animation: `${impact} 175ms 375ms ease-out forwards`,
  '@media': reduced,
})
export const sparks = style({ position: 'absolute', top: '50%', right: 0, pointerEvents: 'none' })
globalStyle(`${sparks} > i`, {
  position: 'absolute',
  background: '#21d78f',
  height: 2,
  width: 'var(--size)',
  transformOrigin: 'left',
  borderRadius: 2,
  animation: `${scatter} 333ms 375ms ease-out forwards`,
  opacity: 0,
  boxShadow: '0 0 4px #49ffbc',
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
    borderRadius: '50%',
    left: 4,
    top: 2,
  },
})
