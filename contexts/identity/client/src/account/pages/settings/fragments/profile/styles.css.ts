import { style }       from '@vanilla-extract/css'
import { globalStyle } from '@vanilla-extract/css'

import { color }       from '@ui/theme/tokens'
import { media }       from '@ui/theme/tokens'
import { typography }  from '@ui/theme/tokens'
import { fontSizes }   from '@ui/theme/tokens'

export const card = style({
  margin: 0,
  padding: '28px 32px 32px',
  border: 'none',
  minWidth: 0,
  borderRadius: 6,
  background: color.surface.base,
  '@media': { [media.compact]: { padding: 20 } },
})
export const title = style({
  margin: 0,
  ...typography.title.lg,
  color: color.text.title,
})
export const fields = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(2,minmax(0,1fr))',
  gap: '56px 24px',
  marginTop: 26,
  '@media': { [media.compact]: { gridTemplateColumns: '1fr', gap: 22 } },
})
export const label = style({
  display: 'grid',
  gap: 16,
  ...typography.label.lg,
  minWidth: 0,
  '@media': { [media.compact]: { gap: 8 } },
})
export const picture = style([
  card,
  { marginTop: 48, paddingBottom: 56, '@media': { [media.compact]: { marginTop: 20 } } },
])
export const row = style({
  display: 'flex',
  gap: 32,
  alignItems: 'center',
  marginTop: 60,
  '@media': { [media.compact]: { marginTop: 24, gap: 16, flexWrap: 'wrap' } },
})
export const avatar = style({
  vars: { '--profile-photo-size': '136px' },
  fontSize: fontSizes.portrait,
  '@media': {
    [media.compact]: { vars: { '--profile-photo-size': '80px' }, fontSize: fontSizes.monogram },
  },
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
  fontSize: fontSizes.regular,
  minHeight: 48,
  paddingInline: 36,
  borderRadius: 8,
  '@media': { [media.compact]: { paddingInline: 16 } },
})
globalStyle(`${actions} button`, {
  minWidth: 256,
  '@media': { [media.compact]: { width: '100%' } },
})
