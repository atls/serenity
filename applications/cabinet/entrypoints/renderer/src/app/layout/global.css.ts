import { globalStyle } from '@vanilla-extract/css'

import { typography }  from '@ui/theme/tokens'

globalStyle('*', { boxSizing: 'border-box' })
globalStyle('body', {
  margin: 0,
  ...typography.body.md,
  minHeight: '100vh',
})
globalStyle('button', { cursor: 'pointer' })
globalStyle('button:disabled', { cursor: 'wait' })
