import { createGlobalThemeContract } from '@vanilla-extract/css'

import { ice }                       from './text.js'

export const palette = {
  account: 'radial-gradient(ellipse at 10% -30%,rgba(120,159,255,.18),transparent 65%)',
  orbit: {
    dusk: '#0b1e4e',
    dawn: '#571b23',
    sun: '#ffd568',
    sunGlow: '#fba33b',
    moonGlow: '#7cbefa',
    ice: ice.title,
    depth: '#72cbff',
    glow: '#3489fc',
    dark: { start: '#2450e7', middle: '#2181ff', flash: '#1766db', end: '#26bdeb' },
    light: { start: '#ffc574', middle: '#ffd971', flash: '#fff1b1', end: '#ff941d' },
  },
  strength: {
    beam: 'linear-gradient(108deg,transparent 37%,#20dc9060 48%,#edfff8 50%,#20dc9077 52%,transparent 63%)',
    flash: '#dcffef',
    glow: '#21e794',
    spark: '#21d78f',
    sparkGlow: '#49ffbc',
  },
}
export const effects = createGlobalThemeContract(
  palette,
  (_, path) => `serenity-effect-${path.join('-')}`
)
