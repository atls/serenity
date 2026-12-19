import { createGlobalThemeContract } from '@vanilla-extract/css'

import { families }                  from './families.js'
import { letterSpacings }            from './letter-spacings.js'
import { lineHeights }               from './line-heights.js'
import { fontSizes }                 from './sizes.js'
import { fontWeights }               from './weights.js'

export const defaults = {
  family: { primary: families.primary.join(', ') },
  size: fontSizes,
  weight: {
    normal: String(fontWeights.normal),
    medium: String(fontWeights.medium),
    semiBold: String(fontWeights.semiBold),
    bold: String(fontWeights.bold),
  },
  height: lineHeights,
  tracking: letterSpacings,
}
export const axes = createGlobalThemeContract(
  defaults,
  (_, path) => `serenity-type-${path.join('-')}`
)
