import { style }      from '@vanilla-extract/css'

import { spacing }    from '@serenity/theme/tokens'
import { media }      from '@serenity/theme/tokens'
import { color }      from '@serenity/theme/tokens'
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
