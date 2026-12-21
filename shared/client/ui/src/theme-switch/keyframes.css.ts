import { keyframes } from '@vanilla-extract/css'

export const dissolve = keyframes({ from: { opacity: 0 }, to: { opacity: 1 } })

export const expand = keyframes({
  from: { clipPath: 'circle(0% at 100% 0%)' },
  to: { clipPath: 'circle(141.422% at 100% 0%)' },
})
