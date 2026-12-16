import { style }       from '@vanilla-extract/css'
import { globalStyle } from '@vanilla-extract/css'

import { color }       from '@ui/theme/tokens'
import { fonts }       from '@ui/theme/tokens'

export const page = style({
  minHeight: '100vh',
  display: 'grid',
  gridTemplateRows: 'auto 1fr',
  fontFamily: fonts.primary,
  padding: '32px 16px 88px',
  boxSizing: 'border-box',
  background: `linear-gradient(170deg, ${color.surface.selection} 0, ${color.surface.page} 140px)`,
})
export const header = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 12,
  flexWrap: 'wrap',
})
export const theme = style({
  '@media': { 'screen and (min-width:660px)': { position: 'absolute', right: 32 } },
})
export const card = style({
  width: 'min(464px,100%)',
  boxSizing: 'border-box',
  margin: '32px auto',
  alignSelf: 'center',
  background: color.surface.base,
  padding: '28px 32px',
  borderRadius: 16,
  border: `1px solid ${color.border.default}`,
})
export const title = style({
  fontSize: 32,
  lineHeight: '40px',
  fontWeight: 600,
  margin: '0 0 8px',
  color: color.text.title,
})
export const form = style({ display: 'grid', gap: 20 })
globalStyle(`${card} p`, { fontSize: 15, lineHeight: '22px', color: color.text.body, margin: 0 })
globalStyle(`${card} a`, { color: color.text.action, fontSize: 14 })
globalStyle(`${card} button`, { borderRadius: 10, minHeight: 56 })
globalStyle(`${card} [role=alert]`, { color: color.text.error })
globalStyle(`${card} [role=alert]:empty`, { display: 'none' })
