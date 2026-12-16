import { globalStyle } from '@vanilla-extract/css'
import { style }       from '@vanilla-extract/css'

import { color }       from '@ui/theme/tokens'

export const avatar = style({
  width: 48,
  height: 48,
  flexShrink: 0,
  display: 'grid',
  placeItems: 'center',
  borderRadius: '50%',
  overflow: 'hidden',
  background: color.surface.avatar,
  color: color.surface.monogram,
  fontWeight: 600,
  fontSize: 18,
})
globalStyle(`${avatar} picture, ${avatar} img`, {
  display: 'block',
  width: '100%',
  height: '100%',
  objectFit: 'cover',
})
export const large = style([
  avatar,
  {
    width: 160,
    height: 160,
    fontSize: 48,
    '@media': { 'screen and (max-width: 700px)': { width: 80, height: 80, fontSize: 30 } },
  },
])
