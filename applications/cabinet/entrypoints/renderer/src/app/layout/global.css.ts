import { globalStyle } from '@vanilla-extract/css'

import { color }       from '@ui/theme/tokens'
import { fonts }       from '@ui/theme/tokens'

globalStyle('*', { boxSizing: 'border-box' })
globalStyle('body', {
  margin: 0,
  fontFamily: `${fonts.primary},sans-serif`,
  minHeight: '100vh',
  fontSize: 15,
  lineHeight: 1.45,
})
globalStyle('a', { textDecoration: 'none', color: color.text.link })
globalStyle('a:hover', { textDecoration: 'underline' })
globalStyle('button', { cursor: 'pointer' })
globalStyle('button:disabled', { cursor: 'wait' })
