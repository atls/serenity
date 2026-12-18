import { keyframes } from '@vanilla-extract/css'
export const expand = keyframes({
  from: { clipPath: 'circle(0% at 100% 0%)' },
  to: { clipPath: 'circle(150% at 100% 0%)' },
})
