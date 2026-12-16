import { style }       from '@vanilla-extract/css'
import { globalStyle } from '@vanilla-extract/css'

import { color }       from '@ui/theme/tokens'

const mobile = 'screen and (max-width: 700px)'
export const card = style({
  margin: 0,
  padding: '28px 32px 32px',
  border: 'none',
  minWidth: 0,
  borderRadius: 6,
  background: color.surface.base,
  '@media': { [mobile]: { padding: 20 } },
})
export const title = style({
  margin: 0,
  fontWeight: 500,
  fontSize: 24,
  lineHeight: '32px',
  color: color.text.title,
})
export const fields = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(2,minmax(0,1fr))',
  gap: '56px 24px',
  marginTop: 26,
  '@media': { [mobile]: { gridTemplateColumns: '1fr', gap: 22 } },
})
export const label = style({
  display: 'grid',
  gap: 16,
  fontSize: 14,
  lineHeight: '20px',
  fontWeight: 500,
  minWidth: 0,
  '@media': { [mobile]: { gap: 8 } },
})
export const picture = style([
  card,
  { marginTop: 48, paddingBottom: 56, '@media': { [mobile]: { marginTop: 20 } } },
])
export const row = style({
  display: 'flex',
  gap: 32,
  alignItems: 'center',
  marginTop: 60,
  '@media': { [mobile]: { marginTop: 24, gap: 16, flexWrap: 'wrap' } },
})
export const avatar = style({
  vars: { '--profile-photo-size': '136px' },
  fontSize: 42,
  '@media': { [mobile]: { vars: { '--profile-photo-size': '80px' }, fontSize: 30 } },
})
export const actions = style({
  display: 'flex',
  gap: 20,
  alignItems: 'center',
  flexWrap: 'wrap',
  marginTop: 32,
})
export const success = style({ color: color.text.success })
export const error = style({ color: color.text.error })
globalStyle(`${actions} button, ${row} button`, {
  fontSize: 15,
  minHeight: 48,
  paddingInline: 36,
  borderRadius: 8,
  '@media': { [mobile]: { paddingInline: 16 } },
})
globalStyle(`${actions} button`, { minWidth: 256, '@media': { [mobile]: { width: '100%' } } })
