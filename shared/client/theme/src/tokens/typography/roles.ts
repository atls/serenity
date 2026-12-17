import { createTypography } from '@atls-ui/theme'

import { families }         from './families.js'
import { letterSpacings }   from './letter-spacings.js'
import { lineHeights }      from './line-heights.js'
import { fontSizes }        from './sizes.js'
import { fontWeights }      from './weights.js'

const role = (size: number, weight: number, height: string) => ({
  fontSize: `${size}px`,
  fontWeight: weight,
  lineHeight: height,
  letterSpacing: letterSpacings.normal,
})

export const typography = createTypography({
  families,
  defaultFamily: 'primary',
  roles: {
    display: {
      lg: role(fontSizes.biggest, fontWeights.bold, lineHeights.hero),
      sm: role(fontSizes.mobileTitle, fontWeights.semiBold, lineHeights.mobile),
      md: role(fontSizes.massive, fontWeights.bold, lineHeights.heading),
    },
    heading: {
      lg: role(fontSizes.massive, fontWeights.semiBold, lineHeights.heading),
      md: role(fontSizes.huge, fontWeights.bold, lineHeights.title),
    },
    body: { md: role(fontSizes.regular, fontWeights.normal, lineHeights.body) },
    label: {
      md: role(fontSizes.small, fontWeights.medium, lineHeights.compact),
      lg: role(fontSizes.field, fontWeights.semiBold, lineHeights.label),
      sm: role(fontSizes.tiny, fontWeights.medium, lineHeights.compact),
    },
  },
})
