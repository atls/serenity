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
      md: role(fontSizes.massive, fontWeights.semiBold, lineHeights.display),
      sm: role(fontSizes.heading, fontWeights.semiBold, lineHeights.display),
    },
    heading: {
      lg: role(fontSizes.massive, fontWeights.semiBold, lineHeights.heading),
      md: role(fontSizes.huge, fontWeights.bold, lineHeights.title),
    },
    title: { lg: role(fontSizes.huge, fontWeights.medium, lineHeights.title) },
    body: {
      md: role(fontSizes.regular, fontWeights.normal, lineHeights.body),
      sm: role(fontSizes.compact, fontWeights.normal, lineHeights.label),
    },
    label: {
      lg: role(fontSizes.compact, fontWeights.medium, lineHeights.label),
      md: role(fontSizes.normal, fontWeights.medium, lineHeights.label),
    },
  },
})
