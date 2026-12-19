import { fontWeights } from './weights.js'

export const fontFaces = [
  { weight: fontWeights.normal, url: new URL('../../fonts/Inter-Regular.woff2', import.meta.url) },
  { weight: fontWeights.medium, url: new URL('../../fonts/Inter-Medium.woff2', import.meta.url) },
  {
    weight: fontWeights.semiBold,
    url: new URL('../../fonts/Inter-SemiBold.woff2', import.meta.url),
  },
  { weight: fontWeights.bold, url: new URL('../../fonts/Inter-Bold.woff2', import.meta.url) },
] as const
