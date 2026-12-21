import { keyframes } from '@vanilla-extract/css'

import { motion }    from '@serenity/theme/tokens'

export const expand = keyframes({
  from: { clipPath: 'circle(0% at 100% 0%)' },
  [`${motion.orbit.reveal}%`]: {
    clipPath: 'circle(0% at 100% 0%)',
    animationTimingFunction: motion.orbit.smooth,
  },
  to: { clipPath: 'circle(141.422% at 100% 0%)' },
})
