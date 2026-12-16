import { globalStyle } from '@vanilla-extract/css'
import { style }       from '@vanilla-extract/css'

import { color }       from '@ui/theme/tokens'
import { fonts }       from '@ui/theme/tokens'

const mobile = 'screen and (max-width:760px)'
export const layout = style({
  fontFamily: `${fonts.primary},sans-serif`,
  color: color.text.primary,
  display: 'grid',
  gridTemplateColumns: 'minmax(0,840px) minmax(200px,256px)',
  gap: 24,
  alignItems: 'start',
  boxSizing: 'border-box',
  maxWidth: 1200,
  padding: '44px 40px 80px',
  margin: '0 auto',
  '@media': { [mobile]: { gridTemplateColumns: 'minmax(0,1fr)', padding: '24px 20px 48px' } },
})
export const results = style({ minWidth: 0 })
export const sidebar = style({ minWidth: 0, '@media': { [mobile]: { display: 'none' } } })
export const heading = style({
  margin: '0 0 16px',
  fontSize: 32,
  lineHeight: '48px',
  fontWeight: 600,
  color: color.text.title,
  '@media': { [mobile]: { fontSize: 26, lineHeight: '36px' } },
})
globalStyle(`${heading} span`, {
  marginLeft: 32,
  fontSize: 24,
  fontWeight: 500,
  color: color.text.body,
})
export const list = style({
  listStyle: 'none',
  margin: '14px -12px 0',
  padding: 0,
  display: 'grid',
  gap: 26,
  gridTemplateColumns: 'minmax(0,1fr)',
  '@media': { [mobile]: { margin: '16px -6px 0', gap: 16 } },
})
export const card = style({
  padding: '14px 11px 35px',
  background: color.surface.base,
  border: `1px solid ${color.border.default}`,
  borderRadius: 16,
  overflowWrap: 'anywhere',
  '@media': { [mobile]: { padding: 14 } },
})
export const header = style({
  display: 'flex',
  gap: 16,
  alignItems: 'center',
  '@media': { [mobile]: { flexWrap: 'wrap', gap: 12 } },
})
export const summary = style({
  flex: '1 1 0',
  minWidth: 0,
  lineHeight: '20px',
  color: color.text.body,
  fontSize: 14,
  '@media': { [mobile]: { flexBasis: '60%' } },
})
export const link = style({
  display: 'inline-block',
  fontWeight: 600,
  color: color.text.title,
  fontSize: 18,
  lineHeight: '24px',
  textDecoration: 'none',
  marginBottom: 4,
  ':hover': { textDecoration: 'underline' },
})
globalStyle(`${header} button`, {
  minWidth: 170,
  minHeight: 44,
  fontSize: 15,
  borderRadius: 10,
  '@media': { [mobile]: { width: '100%' } },
})
export const description = style({
  margin: '16px 0 0',
  lineHeight: '24px',
  fontSize: 15,
  color: color.text.body,
  display: '-webkit-box',
  WebkitLineClamp: 3,
  WebkitBoxOrient: 'vertical',
  overflow: 'hidden',
})
export const works = style({
  display: 'grid',
  marginTop: 16,
  gap: 16,
  gridTemplateColumns: 'repeat(3,minmax(0,1fr))',
  '@media': { [mobile]: { gap: 6 } },
})
globalStyle(`${works} img`, {
  display: 'block',
  width: '100%',
  aspectRatio: '268 / 140',
  objectFit: 'cover',
  borderRadius: 8,
  '@media': { [mobile]: { aspectRatio: '1' } },
})
