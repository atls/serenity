import { style }     from '@vanilla-extract/css'

import { fonts }     from '@serenity/theme/tokens'
import { fontSizes } from '@serenity/theme/tokens'
import { radii }     from '@serenity/theme/tokens'

export const field = style({ width: '100%', minWidth: 0 })

export const control = style({
  fontFamily: fonts.primary,
  fontSize: fontSizes.regular,
  borderRadius: radii.field,
  minHeight: 56,
  paddingInline: 20,
})
