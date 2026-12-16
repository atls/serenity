import { globalStyle } from '@vanilla-extract/css'
import { style }       from '@vanilla-extract/css'

import { color }       from '@ui/theme/tokens'
import { fonts }       from '@ui/theme/tokens'

const mobile = 'screen and (max-width:760px)'
export const editor = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0,840px) minmax(210px,240px)',
  gap: 40,
  alignItems: 'start',
  '@media': { [mobile]: { gridTemplateColumns: 'minmax(0,1fr)', gap: 20 } },
})
export const content = style({
  margin: 0,
  padding: 0,
  border: 0,
  minWidth: 0,
  display: 'grid',
  gap: 48,
  '@media': { [mobile]: { gap: 20 } },
})
export const card = style({
  padding: '24px 32px 32px',
  display: 'grid',
  gap: 32,
  borderRadius: 6,
  background: color.surface.base,
  minWidth: 0,
  '@media': { [mobile]: { padding: 20, gap: 22 } },
})
globalStyle(`${card} h2`, {
  fontSize: 24,
  lineHeight: '32px',
  fontWeight: 500,
  margin: 0,
  color: color.text.title,
})
export const fields = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(2,minmax(0,1fr))',
  gap: 24,
  '@media': { [mobile]: { gridTemplateColumns: 'minmax(0,1fr)', gap: 20 } },
})
export const label = style({
  display: 'grid',
  gap: 12,
  alignContent: 'start',
  fontSize: 14,
  fontWeight: 500,
  minWidth: 0,
})
globalStyle(`${card} select, ${card} textarea`, {
  width: '100%',
  padding: '12px 16px',
  font: 'inherit',
  fontWeight: 400,
  fontSize: 15,
  borderRadius: 4,
  border: `1px solid ${color.border.control}`,
  color: color.text.primary,
  background: color.surface.field,
  minHeight: 48,
})
globalStyle(`${card} select`, {
  appearance: 'none',
  paddingRight: 38,
  backgroundImage: 'var(--draft-arrow)',
  backgroundPosition: 'right 14px center',
  backgroundRepeat: 'no-repeat',
})
globalStyle(`${card} textarea`, { resize: 'vertical', lineHeight: 1.55 })
globalStyle(`${card} input[type=range]`, {
  width: '100%',
  margin: 0,
  accentColor: color.text.action,
  appearance: 'none',
  background: color.surface.divider,
  height: 3,
  cursor: 'pointer',
})
globalStyle(`${card} input[type=range]::-webkit-slider-thumb`, {
  appearance: 'none',
  width: 17,
  height: 17,
  background: 'var(--draft-handle) no-repeat center',
})
export const question = style({
  padding: 0,
  margin: 0,
  border: 0,
  minWidth: 0,
  fontWeight: 500,
  fontSize: 14,
})
globalStyle(`${question} legend`, { padding: 0, marginBottom: 16 })
export const options = style([fields, { rowGap: 14 }])
export const option = style({
  display: 'flex',
  alignItems: 'center',
  gap: 12,
  minHeight: 44,
  color: color.text.body,
  fontWeight: 500,
  fontSize: 13,
  cursor: 'pointer',
  lineHeight: '18px',
})
globalStyle(`${option} input`, {
  flexShrink: 0,
  appearance: 'none',
  height: 24,
  width: 24,
  margin: 0,
  cursor: 'pointer',
  background: 'var(--draft-option) center no-repeat',
})
globalStyle(`${option} input:checked`, {
  backgroundImage: 'var(--draft-selected)',
  backgroundColor: color.surface.selection,
  borderRadius: 4,
})
globalStyle(`${option}:has(:checked)`, { color: color.text.title, fontWeight: 600 })
globalStyle(`${option} input[name=business]`, {
  backgroundImage: 'none',
  border: `1px solid ${color.border.control}`,
  borderRadius: 4,
})
globalStyle(`${option} input[name=business]:checked`, {
  backgroundImage: 'var(--draft-checked)',
  border: 'none',
})
export const aside = style({
  padding: 16,
  background: color.surface.base,
  borderRadius: 6,
  display: 'grid',
  gap: 16,
  position: 'sticky',
  top: 20,
  '@media': { [mobile]: { position: 'static' } },
})
globalStyle(`${editor} p`, { fontSize: 14, lineHeight: '22px', color: color.text.body, margin: 0 })
globalStyle(`${editor} [role=alert]`, { color: color.text.error })
globalStyle(`${editor} [role=status]`, { color: color.text.success })
export const photos = style({ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center' })
export const thumbnail = style({
  padding: 0,
  background: color.surface.panel,
  border: 0,
  position: 'relative',
  display: 'flex',
  borderRadius: 6,
  overflow: 'hidden',
})
globalStyle(`${thumbnail} img`, { objectFit: 'cover' })
globalStyle(`${thumbnail} span`, {
  position: 'absolute',
  top: 2,
  right: 2,
  background: color.surface.base,
  color: color.text.title,
  borderRadius: 20,
  width: 22,
  height: 22,
})
export const picker = style({
  position: 'relative',
  cursor: 'pointer',
  fontSize: 14,
  fontFamily: fonts.primary,
  color: color.text.action,
  padding: '12px 8px 12px 24px',
  background: 'var(--draft-attachment) left center no-repeat',
  ':focus-within': { outline: `2px solid ${color.border.active}` },
})
globalStyle(`${picker} input`, {
  opacity: 0,
  inset: 0,
  position: 'absolute',
  width: '100%',
  cursor: 'pointer',
})
