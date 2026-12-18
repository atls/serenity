import { style }      from '@vanilla-extract/css'

import { spacing }    from '@serenity/theme/tokens'
import { typography } from '@serenity/theme/tokens'
import { radii }      from '@serenity/theme/tokens'

export const field = style({ width: '100%', minWidth: 0 })

export const control = style({
  ...typography.body.md,
  borderRadius: radii.field,
  minHeight: 56,
  paddingInline: spacing.g20,
})
