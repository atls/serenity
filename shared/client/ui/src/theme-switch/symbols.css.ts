import { style }     from '@vanilla-extract/css'
import { createVar } from '@vanilla-extract/css'

import { color }     from '@serenity/theme/tokens'
import { radii }     from '@serenity/theme/tokens'
import { effects }   from '@serenity/theme/tokens'

import { icons }     from './styles.css.js'
import { speed }     from './styles.css.js'
import { reduced }   from './styles.css.js'
import { slider }    from './variants.css.js'
import { corner }    from './variants.css.js'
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
const phase = createVar({ syntax: '<number>', inherits: false, initialValue: '1' })
const direction = createVar()
const angle = `calc((1 - ${phase}) * 2.12rad)`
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
  transition: `${phase} ${speed}`,
  opacity: `clamp(0, ${phase} * 1.6, 1)`,
  transform: `translate(-50%, -50%)
    translate(calc(${direction} * sin(${angle}) * 57%), calc(-1 * ${direction} * (1 - cos(${angle})) * 59%))
    scale(calc(.52 + .48 * ${phase}))`,
  selectors: { [`${slider} &`]: { display: 'none' } },
  '@media': reduced,
})
export const moon = style([
  planet,
  {
    vars: { [direction]: '-1' },
    backgroundImage: icons.moon,
    boxShadow: `0 0 20px 6px ${effects.orbit.moonGlow}`,
    selectors: {
      [`${corner}[aria-pressed=true] &`]: {
        vars: { [phase]: '0' },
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
    vars: { [direction]: '1' },
    backgroundImage: icons.sun,
    backgroundColor: effects.orbit.sun,
    boxShadow: `0 0 18px 8px ${effects.orbit.sunGlow}`,
    selectors: {
      [`${corner}[aria-pressed=false] &`]: {
        vars: { [phase]: '0' },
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
