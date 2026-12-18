import { keyframes } from '@vanilla-extract/css'
export const light = keyframes({
  '0%': { clipPath: 'inset(0 0 0 100%)' },
  '75%': { clipPath: 'inset(0 0 0 0)' },
  '100%': { clipPath: 'inset(0 0 0 0)' },
})

export const flight = keyframes({
  from: { transform: 'translateX(100%) scaleX(0)', opacity: 0 },
  '18%': { opacity: 1 },
  '55%': { transform: 'translateX(36%) scaleX(.64)', opacity: 1 },
  '93%': { transform: 'translateX(0) scaleX(.04)', opacity: 1 },
  to: { transform: 'translateX(0) scaleX(0)', opacity: 0 },
})
export const contact = keyframes({
  from: { opacity: 0, transform: 'scale(.1)' },
  '58%': { opacity: 1, transform: 'scale(1)' },
  to: { opacity: 0, transform: 'scale(.3)' },
})
