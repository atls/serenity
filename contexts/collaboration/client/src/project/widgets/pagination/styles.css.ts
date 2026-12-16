import { style }       from '@vanilla-extract/css'
import { globalStyle } from '@vanilla-extract/css'

import { color }       from '@ui/theme/tokens'

export const footer = style({
  display: 'flex',
  justifyContent: 'space-between',
  gap: 12,
  alignItems: 'center',
  flexWrap: 'wrap',
  marginTop: 8,
  fontSize: 14,
})
globalStyle(`${footer} nav`, { display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'center' })
globalStyle(`${footer} nav a`, {
  minWidth: 34,
  height: 34,
  borderRadius: 4,
  display: 'grid',
  placeItems: 'center',
  fontWeight: 600,
})
globalStyle(`${footer} nav a[aria-current]`, {
  background: color.surface.control,
  color: color.surface['on-control'],
})
