import { style }   from '@vanilla-extract/css'

import { color }   from '@serenity/theme/tokens'
import { radii }   from '@serenity/theme/tokens'
import { effects } from '@serenity/theme/tokens'

import { icons }   from './styles.css.js'
import { speed }   from './styles.css.js'
import { reduced } from './styles.css.js'
import { slider }  from './variants.css.js'
import { corner }  from './variants.css.js'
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
    maskImage: icons.day,
    selectors: { [`${slider}[aria-pressed=false] &`]: { background: color.surface['on-control'] } },
  },
])
export const night = style([
  glyph,
  {
    right: 12,
    maskImage: icons.night,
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
    backgroundImage: icons.moon,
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
      background: `center/contain no-repeat ${icons.glow}`,
      mixBlendMode: 'screen',
      opacity: 0.4,
    },
  },
])
export const sun = style([
  planet,
  {
    backgroundImage: icons.sun,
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
      background: `center/contain no-repeat ${icons.plasma}`,
      mixBlendMode: 'screen',
    },
  },
])
