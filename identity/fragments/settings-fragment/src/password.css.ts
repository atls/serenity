import { style }       from '@vanilla-extract/css'
import { globalStyle } from '@vanilla-extract/css'

import { color }       from '@ui/theme/tokens'
import { fonts }       from '@ui/theme/tokens'

export const card = style({
  width: 'min(464px,calc(100vw - 32px))',
  boxSizing: 'border-box',
  padding: '28px 32px',
  borderRadius: 16,
  border: `1px solid ${color.border.default}`,
  color: color.text.primary,
  background: color.surface.base,
  fontFamily: fonts.primary,
  '@media': { 'screen and (max-width:520px)': { padding: 20 } },
})
export const form = style({
  display: 'grid',
  gap: 24,
  fontFamily: fonts.primary,
  color: color.text.primary,
})
export const heading = style({ fontSize: 32, lineHeight: '40px', fontWeight: 600, margin: 0 })
export const intro = style({
  margin: '8px 0',
  color: color.text.body,
  fontSize: 15,
  lineHeight: '22px',
})
export const warning = style({ color: color.text.error, margin: 0 })
export const theme = style({
  display: 'flex',
  position: 'absolute',
  top: 24,
  right: 24,
  '@media': {
    'screen and (max-width:520px)': {
      position: 'static',
      justifyContent: 'center',
      marginBottom: 20,
    },
  },
})
globalStyle(`${form} input, ${form} button`, { minHeight: 56, borderRadius: 10 })
globalStyle(`${card} a`, { color: color.text.link })
