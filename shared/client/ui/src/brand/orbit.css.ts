import { style }     from '@vanilla-extract/css'
import { createVar } from '@vanilla-extract/css'

import { effects }   from '@serenity/theme/tokens'
import { media }     from '@serenity/theme/tokens'
import { motion }    from '@serenity/theme/tokens'
import { radii }     from '@serenity/theme/tokens'

import { flight }    from './keyframes.css.js'
import { contact }   from './keyframes.css.js'

const { travel, easing, highlight } = motion.orbit
const ink = createVar()
const glow = createVar()
const core = createVar()
const edge = createVar()
const palette = (colors: typeof effects.orbit.dark) => ({
  [ink]: colors.start,
  [glow]: colors.middle,
  [core]: colors.flash,
  [edge]: colors.end,
})

export const orbit = style({
  position: 'absolute',
  top: '50%',
  left: '50%',
  pointerEvents: 'none',
  zIndex: 1,
  selectors: {
    ':root[data-orbit=dark] &': { vars: palette(effects.orbit.dark) },
    ':root[data-orbit=light] &': { vars: palette(effects.orbit.light) },
  },
  '@media': {
    [media.motion]: {
      selectors: {
        ':root[data-orbit] &::before': {
          content: '""',
          position: 'absolute',
          left: 0,
          top: -15,
          width: 'calc(50vw + 52px)',
          height: 30,
          transformOrigin: 'left center',
          background: [
            `radial-gradient(circle,${core} 1px,transparent 1.6px) 0 0/13px 10px`,
            `radial-gradient(circle,${edge} 1px,transparent 1.6px) 3px 4px/9px 13px`,
            `radial-gradient(ellipse,${glow},transparent 66%) center/100% 6px no-repeat`,
            `linear-gradient(90deg,${core},${ink},transparent) center/100% 2px no-repeat`,
          ].join(','),
          maskImage: 'radial-gradient(ellipse,black 10%,transparent 72%)',
          animation: `${flight} ${travel}ms ${easing} both`,
        },
        ':root[data-orbit] &::after': {
          content: '""',
          position: 'absolute',
          top: -12,
          left: -12,
          width: 24,
          height: 24,
          borderRadius: radii.circle,
          background: `radial-gradient(circle,${core},${edge},transparent 70%)`,
          boxShadow: `0 0 16px ${glow}`,
          animation: `${contact} ${highlight}ms ${travel - highlight}ms ease-out both`,
        },
      },
    },
  },
})
