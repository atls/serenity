import type { fontFaces } from './theme/fontFaces.js'

import { injectGlobal }   from '@emotion/css'

type FontFace = (typeof fontFaces)[number]

const fontFace = ({ family, type, weight }: FontFace) => ({
  '@font-face': {
    fontFamily: family,
    fontWeight: weight,
    fontStyle: 'normal' as const,
    src: `local('${family}-${type}'),
          url('${require(`../fonts/${family}-${type}.woff`)}') format('woff'),
          url('${require(`../fonts/${family}-${type}.woff2`)}') format('woff2')`,
  },
})

export const injectFontFaces = (faces: ReadonlyArray<FontFace>) => {
  faces.forEach((face) => {
    try {
      injectGlobal(fontFace(face))
    } catch (error) {
      console.log(error) // eslint-disable-line
    }
  })
}
