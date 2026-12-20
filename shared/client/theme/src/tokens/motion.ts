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
    switchAt: 915,
    revealAt: 798,
    travel: 760,
    slide: 619,
    easing: 'ease-in-out',
    highlight: 140,
    lettering: 440,
    delay: 320,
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
