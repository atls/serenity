import { globalStyle } from '@vanilla-extract/css'
import { style }       from '@vanilla-extract/css'

import { color }       from '@ui/theme/tokens'

const mobile = 'screen and (max-width: 700px)'
export const card = style({
  minWidth: 0,
  padding: '28px 32px 32px',
  background: color.surface.base,
  borderRadius: 6,
  display: 'grid',
  gap: 26,
  '@media': { [mobile]: { padding: 20, gap: 20 } },
})
globalStyle(`${card} h2`, {
  fontWeight: 500,
  fontSize: 24,
  lineHeight: '32px',
  color: color.text.title,
  margin: 0,
})
globalStyle(`${card} p`, { fontSize: 14, lineHeight: '20px', color: color.text.body, margin: 0 })
export const field = style({
  minWidth: 0,
  display: 'grid',
  gap: 12,
  fontSize: 14,
  lineHeight: '20px',
  fontWeight: 500,
})
export const company = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(2,minmax(0,1fr))',
  gap: 24,
  '@media': { [mobile]: { gridTemplateColumns: '1fr' } },
})
globalStyle(`${company}[hidden]`, { display: 'none' })
globalStyle(`${field} select, ${card} textarea`, {
  width: '100%',
  minWidth: 0,
  minHeight: 48,
  borderRadius: 6,
  padding: '12px 16px',
  font: 'inherit',
  fontSize: 15,
  fontWeight: 400,
  lineHeight: '24px',
  color: color.text.primary,
  border: `1px solid ${color.border.control}`,
  background: color.surface.field,
})
globalStyle(`${card} textarea`, { resize: 'vertical' })
export const services = style({ display: 'flex', gap: 8, flexWrap: 'wrap' })
globalStyle(`${services} button`, {
  font: 'inherit',
  border: 0,
  borderRadius: 6,
  background: color.surface.selection,
  color: color.text.title,
  padding: '10px 12px',
  cursor: 'pointer',
  textAlign: 'left',
})
