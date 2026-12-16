import { style }       from '@vanilla-extract/css'

import { color }       from '@ui/theme/tokens'
import { fontSizes }   from '@ui/theme/tokens'
import { fontWeights } from '@ui/theme/tokens'

export const heading = style({
  fontSize: fontSizes.giant,
  fontWeight: fontWeights.semiBold,
  color: color.text.title,
})

export const content = style({
  justifyItems: 'center',
  paddingTop: '20vh',
  gap: 24,
  textAlign: 'center',
})
