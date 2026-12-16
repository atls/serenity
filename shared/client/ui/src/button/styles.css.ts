import { style }       from '@vanilla-extract/css'

import { color }       from '@ui/theme/tokens'
import { fonts }       from '@ui/theme/tokens'
import { fontWeights } from '@ui/theme/tokens'
import { fontSizes }   from '@ui/theme/tokens'
import { radii }       from '@ui/theme/tokens'

export const shape = style({
  fontFamily: fonts.primary,
  fontSize: fontSizes.normal,
  fontWeight: fontWeights.semiBold,
  minHeight: 44,
  paddingInline: 16,
  borderRadius: radii.extra,
})
export const secondaryLink = style([
  shape,
  {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    textDecoration: 'none',
    background: color.surface['soft-action'],
    color: color.text.action,
    width: '100%',
    paddingInline: 12,
    boxSizing: 'border-box',
    ':hover': { background: color.surface.selection },
  },
])
