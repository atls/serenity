import { style }       from '@vanilla-extract/css'
import { globalStyle } from '@vanilla-extract/css'

import { color }       from '@ui/theme/tokens'

const mobile = 'screen and (max-width:760px)'
export const heading = style({
  margin: '0 0 20px',
  color: color.text.title,
  fontWeight: 600,
  fontSize: 32,
  lineHeight: '48px',
  '@media': { [mobile]: { fontSize: 26, lineHeight: '36px' } },
})
export const tabs = style({
  display: 'flex',
  gap: 28,
  flexWrap: 'wrap',
  marginBottom: 26,
  fontSize: 15,
  lineHeight: '24px',
  '@media': { [mobile]: { gap: 16, marginBottom: 18 } },
})
globalStyle(`${tabs} a`, { color: color.text.body })
globalStyle(`${tabs} a[aria-current]`, { fontWeight: 600, color: color.text.title })
export const card = style({
  background: color.surface.base,
  color: color.text.body,
  padding: '6px 24px 14px',
  borderRadius: 16,
  '@media': { [mobile]: { padding: '4px 16px 14px' } },
})
export const items = style({ listStyle: 'none', margin: 0, padding: 0 })
globalStyle(`${items} li`, { borderBottom: `1px solid ${color.border.default}` })
export const proposals = style({
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: 44,
  fontWeight: 600,
  marginTop: -8,
  paddingBottom: 8,
})
export const order = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0,1fr) auto',
  gap: '6px 16px',
  paddingBlock: 16,
  lineHeight: '22px',
  color: color.text.body,
  overflowWrap: 'anywhere',
  ':hover': { textDecoration: 'none' },
  '@media': { [mobile]: { gridTemplateColumns: '1fr' } },
})
globalStyle(`${order} strong`, {
  fontWeight: 600,
  fontSize: 18,
  lineHeight: '24px',
  color: color.text.title,
})
globalStyle(`${order}:hover strong`, { color: color.text.action, textDecoration: 'underline' })
export const budget = style({ fontSize: 15, fontWeight: 500 })
export const status = style({ gridColumn: '1 / -1', fontSize: 13, fontWeight: 500 })
export const description = style({
  gridColumn: '1 / -1',
  fontSize: 14,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
})
export const empty = style({ paddingBlock: 28 })
globalStyle(`${empty} h2`, { color: color.text.title, margin: 0, fontSize: 21 })
export const create = style({
  display: 'inline-block',
  background: color.surface.control,
  color: color.surface['on-control'],
  borderRadius: 24,
  marginTop: 16,
  padding: '12px 24px',
  fontWeight: 600,
})
