import { style }       from '@vanilla-extract/css'

import { color }       from '@ui/theme/tokens'
import { fontWeights } from '@ui/theme/tokens'

export const link = style({
  color: color.text.link,
  selectors: { "&[aria-current='page']": { fontWeight: fontWeights.semiBold } },
})
