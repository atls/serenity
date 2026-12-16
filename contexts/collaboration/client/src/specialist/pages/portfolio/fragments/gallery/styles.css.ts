import { globalStyle } from '@vanilla-extract/css'
import { style }       from '@vanilla-extract/css'

import { color }       from '@ui/theme/tokens'

const mobile = 'screen and (max-width:760px)'
export const layout = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0,840px) minmax(200px,256px)',
  gap: '16px 24px',
  alignItems: 'start',
  '@media': { [mobile]: { gridTemplateColumns: 'minmax(0,1fr)', gap: 20 } },
})
export const heading = style({
  margin: 0,
  color: color.text.title,
  fontSize: 32,
  fontWeight: 600,
  lineHeight: '48px',
  '@media': { [mobile]: { fontSize: 26, lineHeight: '36px' } },
})
globalStyle(`${heading} span`, {
  marginLeft: 32,
  fontWeight: 500,
  fontSize: 20,
  color: color.text.body,
})
export const gallery = style({
  listStyle: 'none',
  display: 'grid',
  gridTemplateColumns: 'repeat(3,minmax(0,1fr))',
  gap: '32px 18px',
  margin: 0,
  padding: 0,
  background: color.surface.base,
  '@media': { [mobile]: { gridTemplateColumns: 'repeat(2,minmax(0,1fr))', gap: '20px 12px' } },
})
globalStyle(`${gallery} a`, {
  display: 'block',
  fontWeight: 500,
  fontSize: 15,
  color: color.text.title,
  lineHeight: '22px',
  overflowWrap: 'anywhere',
})
globalStyle(`${gallery} img`, {
  display: 'block',
  width: '100%',
  height: 'auto',
  aspectRatio: '1',
  objectFit: 'cover',
})
export const caption = style({ display: 'block', padding: '16px 0 18px' })
export const missing = style({
  display: 'grid',
  placeItems: 'center',
  aspectRatio: '1',
  background: color.surface.panel,
  color: color.text.body,
})
export const side = style({
  gridColumn: 2,
  gridRow: '1 / 3',
  '@media': { [mobile]: { gridColumn: 'auto', gridRow: 'auto' } },
})
globalStyle(`${side} h2`, {
  margin: '0 0 16px',
  fontSize: 18,
  fontWeight: 500,
  paddingTop: 12,
  lineHeight: '36px',
  color: color.text.title,
  '@media': { [mobile]: { display: 'none' } },
})
globalStyle(`${side} nav`, {
  background: color.surface.base,
  '@media': { [mobile]: { display: 'flex' } },
})
globalStyle(`${side} a`, {
  display: 'block',
  padding: '17px 20px',
  fontWeight: 500,
  color: color.text.title,
  borderBottom: `1px solid ${color.border.default}`,
  '@media': { [mobile]: { flex: 1, padding: 12 } },
})
globalStyle(`${side} button`, {
  minHeight: 48,
  fontSize: 15,
  marginTop: 64,
  borderRadius: 10,
  '@media': { [mobile]: { marginTop: 16 } },
})
export const empty = style({ padding: 32, background: color.surface.base, borderRadius: 6 })
globalStyle(`${empty} h2`, { fontSize: 22, fontWeight: 500, margin: 0, color: color.text.title })
globalStyle(`${empty} p`, { color: color.text.body, margin: '12px 0 0' })
