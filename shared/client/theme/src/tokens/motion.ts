import { animations } from '@atls-ui/theme/tokens'

export const motion = {
  control: {
    transitionProperty: 'background-color, color, border-color, outline-color, box-shadow',
    transitionDuration: animations.duration.sm,
    transitionTimingFunction: animations.easing.easeOut,
  },
  wave: { duration: 3500 },
  orbit: {
    duration: 1375,
    reveal: 58,
    stream: { delay: 75.6, duration: 800.3, contact: 866, fade: 351 },
    brand: { delay: 869, duration: 282 },
    slide: 618.75,
    smooth: 'cubic-bezier(.333, 0, .667, 1)',
    easing: 'ease-in-out',
    highlight: 140,
  },
  strength: {
    rays: 22,
    angle: 137.5,
    lengths: [2, 5, 8, 4, 7, 3, 6],
    distance: 14,
    spread: 34,
    sweep: 375,
    flash: 175,
    sparks: 333,
    outline: 220,
    color: 180,
  },
} as const
