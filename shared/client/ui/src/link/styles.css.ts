import { style } from '@vanilla-extract/css'

import { color } from '@serenity/theme/tokens'
import { axes }  from '@serenity/theme/tokens'

export const link = style({
  color: color.text.link,
  selectors: { "&[aria-current='page']": { fontWeight: axes.weight.semiBold } },
})
