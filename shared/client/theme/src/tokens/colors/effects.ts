import { createGlobalThemeContract } from '@vanilla-extract/css'

export const palette = {
  account: 'radial-gradient(ellipse at 10% -30%,rgba(120,159,255,.18),transparent 65%)',
  orbit: {
    dusk: 'radial-gradient(circle closest-side, #80d6ff, #274fa1 50%, #102557)',
    dawn: 'radial-gradient(circle closest-side, #ffd24f, #a53d12 54%, #632026)',
    halo: 'inset 0 0 0 1.5px #ffffff90, inset 0 0 18px #ffffffe0',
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
