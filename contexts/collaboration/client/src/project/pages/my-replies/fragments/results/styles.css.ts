import { style }       from '@vanilla-extract/css'
import { globalStyle } from '@vanilla-extract/css'

import { color }       from '@ui/theme/tokens'

const mobile = 'screen and (max-width:760px)'
export const heading = style({
  color: color.text.title,
  fontSize: 32,
  lineHeight: '48px',
  fontWeight: 600,
  margin: '0 0 20px',
  '@media': { [mobile]: { fontSize: 26, lineHeight: '36px' } },
})
export const tabs = style({
  display: 'flex',
  gap: 24,
  flexWrap: 'wrap',
  marginBottom: 20,
  '@media': { [mobile]: { gap: 14, fontSize: 14 } },
})
globalStyle(`${tabs} a`, { color: color.text.body })
globalStyle(`${tabs} [aria-current]`, { color: color.text.title, fontWeight: 600 })
export const card = style({
  padding: '8px 24px 12px',
  background: color.surface.base,
  color: color.text.body,
  borderRadius: 12,
  '@media': { [mobile]: { paddingInline: 16 } },
})
export const items = style({ padding: 0, margin: 0, listStyle: 'none' })
export const offer = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0,1fr) auto',
  alignItems: 'baseline',
  gap: '6px 12px',
  paddingBlock: 14,
  overflowWrap: 'anywhere',
  lineHeight: '22px',
  borderBottom: `1px solid ${color.border.default}`,
  color: color.text.body,
  ':hover': { textDecoration: 'none' },
  '@media': {
    [mobile]: {
      paddingBlock: 16,
      gap: '6px 8px',
      gridTemplateColumns: 'minmax(0,1fr) fit-content(45%)',
    },
  },
})
globalStyle(`${offer} strong`, {
  color: color.text.title,
  fontSize: 18,
  fontWeight: 600,
  lineHeight: '24px',
  '@media': { [mobile]: { fontSize: 15 } },
})
export const price = style({
  fontWeight: 500,
  fontSize: 15,
  textAlign: 'right',
  '@media': { [mobile]: { fontSize: 13 } },
})
export const status = style({ fontSize: 13, fontWeight: 500, gridColumn: '1 / -1' })
export const preview = style({
  fontSize: 14,
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  '@media': { [mobile]: { gridColumn: '1 / -1' } },
})
export const action = style({
  fontWeight: 600,
  color: color.text.action,
  fontSize: 14,
  gridColumn: 2,
  justifySelf: 'end',
  '@media': { [mobile]: { gridColumn: '1 / -1', justifySelf: 'start' } },
})
globalStyle(`${offer}:hover ${action}`, { textDecoration: 'underline' })
export const empty = style({ paddingBlock: 24, display: 'grid', gap: 20 })
globalStyle(`${empty} h2`, { fontSize: 20, color: color.text.title, margin: 0 })
