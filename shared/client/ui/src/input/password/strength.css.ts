import { style }         from '@vanilla-extract/css'
import { styleVariants } from '@vanilla-extract/css'

import { color }         from '@serenity/theme/tokens'
import { media }         from '@serenity/theme/tokens'
import { motion }        from '@serenity/theme/tokens'
import { radii }         from '@serenity/theme/tokens'

const base = style({
  position: 'absolute',
  inset: 0,
  borderRadius: radii.field,
  pointerEvents: 'none',
  border: '2px solid currentColor',
  transition: `clip-path ${motion.strength.outline}ms ease,color ${motion.strength.color}ms`,
  overflow: 'hidden',
  '@media': { [media.reducedMotion]: { transition: 'none' } },
})

export const outline = styleVariants(
  {
    weak: { clipPath: 'inset(0 67% 0 0)', color: color.text.error },
    medium: { clipPath: 'inset(0 33% 0 0)', color: color.border.active },
    strong: { clipPath: 'inset(0)', color: color.text.success },
  },
  (appearance) => [base, appearance]
)
