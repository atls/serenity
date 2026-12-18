import { createTypography } from '@atls-ui/theme'

import { axes }             from './variables.js'

const { size: fontSizes, weight: fontWeights, height: lineHeights, tracking: letterSpacings } = axes
const role = (size: string, weight: string, height: string) => ({
  fontSize: size,
  fontWeight: weight,
  lineHeight: height,
  letterSpacing: letterSpacings.normal,
})

export const typography = createTypography({
  families: { primary: [axes.family.primary] },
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
    body: {
      lg: role(fontSizes.regular, fontWeights.medium, lineHeights.body),
      sm: role(fontSizes.normal, fontWeights.medium, lineHeights.compact),
      md: role(fontSizes.regular, fontWeights.normal, lineHeights.body),
    },
    title: {
      lg: role(fontSizes.extra, fontWeights.semiBold, lineHeights.body),
      md: role(fontSizes.normal, fontWeights.semiBold, lineHeights.compact),
    },
    caption: role(fontSizes.tiny, fontWeights.semiBold, lineHeights.compact),
    overline: {
      ...role(fontSizes.tiny, fontWeights.semiBold, lineHeights.compact),
      letterSpacing: letterSpacings.wide,
    },
    label: {
      md: role(fontSizes.small, fontWeights.medium, lineHeights.compact),
      lg: role(fontSizes.field, fontWeights.semiBold, lineHeights.label),
      sm: role(fontSizes.tiny, fontWeights.medium, lineHeights.compact),
    },
  },
})
