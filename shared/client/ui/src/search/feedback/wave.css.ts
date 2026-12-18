import { style }     from '@vanilla-extract/css'
import { keyframes } from '@vanilla-extract/css'

import { motion }    from '@serenity/theme/tokens'
import { media }     from '@serenity/theme/tokens'

const layers = (front: URL, back: URL) => `url("${front.href}"),url("${back.href}")`
const light = layers(
  new URL('./assets/band-1-0.png', import.meta.url),
  new URL('./assets/band-0-0.png', import.meta.url)
)
const dark = layers(
  new URL('./assets/band-1-1.png', import.meta.url),
  new URL('./assets/band-0-1.png', import.meta.url)
)
const flow = keyframes({
  from: { backgroundPosition: 'right center, right center' },
  to: { backgroundPosition: 'left center, left center' },
})
export const wave = style({
  width: 164,
  height: 32,
  backgroundImage: light,
  backgroundSize: 'auto 100%',
  backgroundRepeat: 'no-repeat',
  maskImage: 'linear-gradient(to right,transparent,black 15%,black 85%,transparent)',
  animation: `${flow} ${motion.wave.duration}ms ${motion.wave.easing} infinite`,
  selectors: { ':root[data-theme=dark] &': { backgroundImage: dark } },
  '@media': {
    [media.dark]: { selectors: { ':root:not([data-theme]) &': { backgroundImage: dark } } },
    [media.reducedMotion]: { display: 'none', animation: 'none' },
  },
})
