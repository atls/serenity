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
    revealAt: 797.5,
    stream: { start: 0.055, travel: 0.49, tail: 0.194, collapse: 0.443, count: 245 },
    brand: { delay: 869, duration: 282 },
    slide: 618.75,
    smooth: 'cubic-bezier(.333, 0, .667, 1)',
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
