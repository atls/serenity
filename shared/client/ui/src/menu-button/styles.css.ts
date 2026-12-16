import { style } from '@vanilla-extract/css'

import { radii } from '@ui/theme/tokens'

export const square = style({
  width: 44,
  height: 44,
  borderRadius: radii.extra,
  padding: 0,
  marginRight: 8,
})
export const bars = style({
  display: 'block',
  width: 20,
  height: 10,
  borderBlock: '2px solid currentColor',
  boxSizing: 'border-box',
})
