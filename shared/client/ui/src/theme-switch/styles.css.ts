import { globalStyle } from '@vanilla-extract/css'
import { style }       from '@vanilla-extract/css'

import { color }       from '@ui/theme/tokens'

export const switcher = style({
  display: 'flex',
  alignItems: 'center',
  marginLeft: 'auto',
  background: color.surface.selection,
  borderRadius: 24,
  padding: 2,
})
globalStyle(`${switcher} button`, {
  width: 40,
  height: 40,
  display: 'grid',
  placeItems: 'center',
  border: 'none',
  borderRadius: '50%',
  background: 'transparent',
  color: color.text.body,
})
globalStyle(`${switcher} [aria-pressed=true]`, {
  background: color.surface.control,
  color: color.surface['on-control'],
})
