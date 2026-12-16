import { style } from '@vanilla-extract/css'

import { color } from '@ui/theme/tokens'

export const switcher = style({
  alignItems: 'center',
  marginLeft: 'auto',
  background: color.surface.selection,
  borderRadius: 24,
  padding: 2,
})
export const action = style({
  width: 40,
  height: 40,
  minHeight: 40,
  padding: 0,
  borderRadius: '50%',
})
