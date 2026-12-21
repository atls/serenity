import { globalStyle } from '@vanilla-extract/css'
import { style }       from '@vanilla-extract/css'

import { effects }     from '@serenity/theme/tokens'
import { media }       from '@serenity/theme/tokens'
import { motion }      from '@serenity/theme/tokens'
import { radii }       from '@serenity/theme/tokens'

import { impact }      from './keyframes.css.js'
import { scatter }     from './keyframes.css.js'
import { sweep }       from './keyframes.css.js'

const reduced = { [media.reducedMotion]: { animation: 'none', opacity: 0 } }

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
export const spark = style({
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

const { rays, angle, distance, spread, lengths } = motion.strength
for (let i = 0; i < rays; i += 1) {
  globalStyle(`${spark}:nth-child(${i + 1})`, {
    vars: {
      '--angle': `${i * angle}deg`,
      '--travel': `${distance + ((i * 17) % spread)}px`,
      '--size': `${lengths[i % lengths.length]}px`,
    },
  })
}
