import { globalStyle } from '@vanilla-extract/css'

import { fonts }       from '@ui/theme/tokens'

globalStyle('*', { boxSizing: 'border-box' })
globalStyle('body', {
  margin: 0,
  fontFamily: `${fonts.primary},sans-serif`,
  minHeight: '100vh',
  fontSize: 15,
  lineHeight: 1.45,
})
globalStyle('button', { cursor: 'pointer' })
globalStyle('button:disabled', { cursor: 'wait' })
