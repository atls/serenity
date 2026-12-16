import { style }     from '@vanilla-extract/css'

import { fonts }     from '@ui/theme/tokens'
import { fontSizes } from '@ui/theme/tokens'
import { radii }     from '@ui/theme/tokens'

export const field = style({ width: '100%', minWidth: 0 })

export const control = style({
  fontFamily: fonts.primary,
  fontSize: fontSizes.regular,
  borderRadius: radii.extra,
  minHeight: 48,
  paddingInline: 16,
})
