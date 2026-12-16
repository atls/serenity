import { style } from '@vanilla-extract/css'

import { color } from '@ui/theme/tokens'

export const list = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0,1fr)',
  gap: 16,
  padding: 0,
  margin: 0,
  listStyle: 'none',
})
export const card = style({
  minWidth: 0,
  padding: '16px 24px',
  background: color.surface.base,
  border: `1px solid ${color.border.default}`,
  borderRadius: 16,
  overflowWrap: 'anywhere',
  '@media': { 'screen and (max-width:760px)': { padding: 14 } },
})
export const header = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'baseline',
  justifyContent: 'space-between',
  gap: 12,
})
export const title = style({
  fontSize: 18,
  lineHeight: '26px',
  fontWeight: 600,
  margin: 0,
  minWidth: 0,
})
export const link = style({
  color: color.text.title,
  textDecoration: 'none',
  ':hover': { textDecoration: 'underline' },
})
export const budget = style({
  color: color.text.title,
  fontSize: 18,
  fontWeight: 600,
  fontVariantNumeric: 'tabular-nums',
})
export const description = style({
  margin: '12px 0',
  color: color.text.body,
  fontSize: 15,
  lineHeight: '24px',
})
export const details = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: '8px 16px',
  marginTop: 16,
  fontSize: 14,
  lineHeight: '20px',
  color: color.text.secondary,
})
export const category = style({
  color: color.text.action,
  background: color.surface['soft-action'],
  padding: '3px 8px',
  borderRadius: 6,
})
