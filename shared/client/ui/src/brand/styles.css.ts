import { style }       from '@vanilla-extract/css'

import { color }       from '@ui/theme/tokens'
import { fonts }       from '@ui/theme/tokens'
import { fontWeights } from '@ui/theme/tokens'

export const symbol = style({
  display: 'block',
  flexShrink: 0,
  width: 52,
  height: 46.7832,
  backgroundPosition: 'center',
  backgroundSize: 'contain',
  backgroundRepeat: 'no-repeat',
})

export const mark = style([symbol, { width: 32, height: 29 }])

export const signature = style({
  display: 'inline-flex',
  position: 'relative',
  alignItems: 'center',
  gap: 16,
  width: 226,
  height: 56,
  color: color.text['on-nav'],
  fontFamily: fonts.primary,
  fontWeight: fontWeights.bold,
  fontSize: 32,
  lineHeight: '40px',
})

export const wave = style({
  position: 'absolute',
  left: 42,
  top: 23.8,
  width: 160,
  height: 9.2,
  backgroundColor: color.surface.account,
  maskRepeat: 'no-repeat',
  maskSize: 'contain',
})
