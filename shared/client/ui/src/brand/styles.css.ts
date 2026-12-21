import { style }      from '@vanilla-extract/css'

import { spacing }    from '@serenity/theme/tokens'
import { media }      from '@serenity/theme/tokens'
import { color }      from '@serenity/theme/tokens'
import { effects }    from '@serenity/theme/tokens'
import { motion }     from '@serenity/theme/tokens'
import { typography } from '@serenity/theme/tokens'

const ice = new URL('./assets/ice.svg', import.meta.url)
const depth = new URL('./assets/depth.svg', import.meta.url)
const small = new URL('./assets/compact.svg', import.meta.url)
const line = new URL('./assets/wave.svg', import.meta.url)
export const home = style({
  WebkitTapHighlightColor: 'transparent',
  selectors: {
    'a&:is(:hover,:active,:focus:not(:focus-visible))': {
      outline: 'none',
      background: 'transparent',
      boxShadow: 'none',
    },
    'a&:focus-visible': { outline: `2px solid ${color.border.active}`, outlineOffset: 4 },
    ':root[data-orbit] &': { viewTransitionName: 'theme-brand' },
  },
})

export const signature = style({
  position: 'relative',
  display: 'inline-flex',
  verticalAlign: 'middle',
  alignItems: 'center',
  gap: spacing.g16,
  height: 56,
  minWidth: 226,
  color: color.text['on-nav'],
  ...typography.display.md,
  '@media': {
    [media.mobile]: { minWidth: 160, height: 40, gap: spacing.g12, ...typography.heading.md },
  },
})

export const word = style({
  position: 'relative',
  '@media': {
    [media.motion]: {
      selectors: {
        ':root[data-orbit] &::before': {
          content: 'attr(data-name)',
          position: 'absolute',
          inset: 0,
          clipPath: 'inset(0 0 0 var(--orbit-front, 100%))',
          color: effects.orbit.depth,
          textShadow: `0 0 10px ${effects.orbit.glow}`,
        },
        ':root[data-orbit=light] &::before': {
          color: effects.orbit.ice,
          textShadow: `0 0 6px ${effects.orbit.light.flash}`,
        },
        ':root[data-orbit=dark][data-theme=dark] &::before, :root[data-orbit=light][data-theme=light] &::before':
          {
            opacity: 0,
            transition: `opacity ${motion.orbit.brand.duration}ms ${motion.orbit.smooth}`,
          },
      },
    },
  },
})
export const wave = style({
  position: 'absolute',
  top: '39%',
  left: '-21%',
  width: '126%',
  height: '23%',
  maskImage: `url("${line.href}")`,
  maskSize: 'contain',
  maskRepeat: 'no-repeat',
  background: color.surface.page,
})
export const compact = style({ display: 'inline-flex', verticalAlign: 'middle' })
export const mark = style({
  position: 'relative',
  display: 'block',
  width: 52,
  height: 47,
  background: `url("${ice.href}") center / contain no-repeat`,
  '@media': {
    [media.mobile]: { width: 37, height: 34 },
    [media.dark]: {
      selectors: { ':root:not([data-theme]) &': { backgroundImage: `url("${depth.href}")` } },
    },
  },
  selectors: {
    [`${compact} &`]: { width: 28, height: 26, backgroundImage: `url("${small.href}")` },
    ':root[data-theme=dark] &': { backgroundImage: `url("${depth.href}")` },
  },
})
