import { style }      from '@vanilla-extract/css'

import { spacing }    from '@serenity/theme/tokens'
import { typography } from '@serenity/theme/tokens'
import { radii }      from '@serenity/theme/tokens'
import { media }      from '@serenity/theme/tokens'
import { motion }     from '@serenity/theme/tokens'
import { color }      from '@serenity/theme/tokens'

export const interaction = style({
  selectors: {
    '&&': motion.control,
    '&&:has([aria-invalid=true], :user-invalid):not([data-disabled=true])': {
      borderColor: color.border.error,
      outlineColor: color.border.error,
    },
  },
  '@media': {
    [media.reducedMotion]: { selectors: { '&&': { transition: 'none' } } },
  },
})

export const field = style({ width: '100%', minWidth: 0 })

export const control = style([
  interaction,
  {
    ...typography.control.field,
    borderRadius: radii.field,
    minHeight: 56,
    paddingInline: spacing.g24,
  },
])
