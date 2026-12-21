import { style }     from '@vanilla-extract/css'
import { keyframes } from '@vanilla-extract/css'

import { media }     from '@serenity/theme/tokens'
import { motion }    from '@serenity/theme/tokens'

import { surface }   from './styles.css.js'
import { scale }     from './variants.css.js'

const { slide } = motion.orbit
const phase = (visible: number, direction: number) => {
  const angle = (1 - visible) * 2.12
  const x = direction * Math.sin(angle) * 57
  const y = -direction * (1 - Math.cos(angle)) * 59
  const light = Math.min(1, visible * 1.6)
  return {
    transform: `translate(-50%, -50%) translate(${x}%, ${y}%) scale(${0.52 + 0.48 * visible})`,
    opacity: light * light * (3 - 2 * light),
  }
}

function arc(direction: number) {
  const stops = 20
  return keyframes(
    Object.fromEntries(
      Array.from({ length: stops + 1 }, (_, step) => {
        const t = step / stops
        return [`${100 * t}%`, phase(t * t * (3 - 2 * t), direction)]
      })
    )
  )
}

const planet = (direction: number, diameter: number, texture: URL, glow: URL) => {
  const path = arc(direction)
  const dark = direction === 1
  const hidden = dark ? 'false' : 'true'
  const unit = (value: number) => `calc(${value}px * ${scale})`
  return style({
    position: 'absolute',
    left: unit(32),
    top: unit(60),
    width: unit(diameter),
    height: unit(diameter),
    mixBlendMode: dark ? 'screen' : 'normal',
    ...phase(1, direction),
    '::before': {
      content: '""',
      position: 'absolute',
      width: unit(54),
      height: unit(54),
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      background: `url("${glow.href}") center / contain no-repeat`,
    },
    '::after': {
      content: '""',
      position: 'absolute',
      inset: 0,
      background: `url("${texture.href}") center / contain no-repeat`,
    },
    selectors: {
      [`${surface}[aria-pressed=${hidden}] &`]: phase(0, direction),
    },
    '@media': {
      [media.motion]: {
        selectors: {
          [`:root[data-orbit=${dark ? 'dark' : 'light'}] &`]: {
            animation: `${path} ${slide}ms linear both`,
          },
          [`:root[data-orbit=${dark ? 'light' : 'dark'}] &`]: {
            animation: `${path} ${slide}ms linear reverse both`,
          },
        },
      },
    },
  })
}

export const moon = planet(
  -1,
  32,
  new URL('./assets/moon.png', import.meta.url),
  new URL('./assets/glow.svg', import.meta.url)
)
export const sun = planet(
  1,
  43,
  new URL('./assets/sun.png', import.meta.url),
  new URL('./assets/plasma.svg', import.meta.url)
)
