import { style } from '@vanilla-extract/css'

import { color } from '@ui/theme/tokens'

const mobile = 'screen and (max-width:760px)'
export const back = style({
  display: 'inline-block',
  marginBottom: 12,
  fontSize: 14,
  fontWeight: 500,
})
export const heading = style({
  margin: '0 0 20px',
  color: color.text.title,
  fontSize: 32,
  fontWeight: 600,
  lineHeight: '44px',
  overflowWrap: 'anywhere',
  '@media': { [mobile]: { fontSize: 26, lineHeight: '36px' } },
})
export const summary = style({ margin: '0 0 16px', fontSize: 14, color: color.text.body })
export const items = style({
  listStyle: 'none',
  display: 'grid',
  gridTemplateColumns: 'minmax(0,1fr)',
  gap: 18,
  padding: 0,
  margin: 0,
})
export const card = style({
  background: color.surface.base,
  color: color.text.body,
  padding: 20,
  borderRadius: 12,
  border: `1px solid ${color.border.default}`,
  overflowWrap: 'anywhere',
  lineHeight: '22px',
})
export const identity = style({
  display: 'flex',
  gap: '8px 18px',
  flexWrap: 'wrap',
  justifyContent: 'space-between',
  alignItems: 'center',
})
export const link = style({
  display: 'flex',
  minWidth: 0,
  gap: 12,
  alignItems: 'center',
  color: color.text.title,
})
export const proposal = style({ marginBlock: 14, whiteSpace: 'pre-wrap', fontSize: 15 })
export const status = style({ fontSize: 13, fontWeight: 500, color: color.text.body })
export const work = style({ fontSize: 14, fontWeight: 600, display: 'inline-block' })
export const empty = style({ margin: 0, fontWeight: 600, fontSize: 20, color: color.text.title })
export const open = style({
  display: 'inline-flex',
  alignItems: 'center',
  fontWeight: 600,
  minHeight: 44,
  marginTop: 16,
})
