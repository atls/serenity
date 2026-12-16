import { injectGlobal }    from '@emotion/css'

import { fontFaces }       from './tokens/index.js'
import { injectFontFaces } from './utils.js'

export const injectGlobalStyles = () => {
  injectFontFaces(fontFaces)

  injectGlobal({
    html: {},
    body: {
      WebkitFontSmoothing: 'antialiased',
      WebkitOverflowScrolling: 'touch',
      height: '100%',
      margin: 0,
    },
  })
}
