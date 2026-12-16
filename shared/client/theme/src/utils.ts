import type { fontFaces } from './tokens/typography/faces.js'

import { injectGlobal }   from '@emotion/css'

type FontFace = (typeof fontFaces)[number]

const sources = {
  SemiBold: {
    woff: new URL('./fonts/Inter-SemiBold.woff', import.meta.url),
    woff2: new URL('./fonts/Inter-SemiBold.woff2', import.meta.url),
  },
  Medium: {
    woff: new URL('./fonts/Inter-Medium.woff', import.meta.url),
    woff2: new URL('./fonts/Inter-Medium.woff2', import.meta.url),
  },
  Regular: {
    woff: new URL('./fonts/Inter-Regular.woff', import.meta.url),
    woff2: new URL('./fonts/Inter-Regular.woff2', import.meta.url),
  },
}

const publicPath = (asset: URL) => (asset.protocol === 'file:' ? undefined : asset.pathname)

const fontFace = ({ family, type, weight }: FontFace) => {
  const { woff, woff2 } = sources[type]
  const formats = [
    { path: publicPath(woff), format: 'woff' },
    { path: publicPath(woff2), format: 'woff2' },
  ]
  const src = [
    `local('${family}-${type}')`,
    ...formats.flatMap(({ path, format }) => (path ? [`url('${path}') format('${format}')`] : [])),
  ].join(', ')
  return {
    '@font-face': {
      fontFamily: family,
      fontWeight: weight,
      fontStyle: 'normal' as const,
      src,
    },
  }
}

export const injectFontFaces = (faces: ReadonlyArray<FontFace>) => {
  faces.forEach((face) => {
    injectGlobal(fontFace(face))
  })
}
