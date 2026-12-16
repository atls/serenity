import { globalStyle } from '@vanilla-extract/css'
import { style }       from '@vanilla-extract/css'

import { color }       from '@ui/theme/tokens'

const mobile = 'screen and (max-width:760px)'
export const title = style({
  margin: '0 0 28px',
  fontSize: 32,
  lineHeight: '48px',
  fontWeight: 600,
  color: color.text.title,
  '@media': { [mobile]: { fontSize: 26, lineHeight: '36px', marginBottom: 20 } },
})
export const form = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0,840px) minmax(210px,240px)',
  gap: 40,
  alignItems: 'start',
  '@media': { [mobile]: { gridTemplateColumns: 'minmax(0,1fr)', gap: 20 } },
})
export const content = style({
  display: 'grid',
  gap: 48,
  minWidth: 0,
  padding: 0,
  border: 0,
  margin: 0,
  '@media': { [mobile]: { gap: 20 } },
})
export const card = style({
  minWidth: 0,
  padding: '24px 32px 32px',
  borderRadius: 6,
  background: color.surface.base,
  '@media': { [mobile]: { padding: 20 } },
})
globalStyle(`${card} h2`, {
  margin: '0 0 20px',
  fontWeight: 500,
  fontSize: 24,
  lineHeight: '32px',
  color: color.text.title,
})
globalStyle(`${card} p`, {
  margin: '-8px 0 28px',
  color: color.text.body,
  fontSize: 13,
  lineHeight: '18px',
  fontWeight: 500,
})
export const thumbnails = style({
  minHeight: 314,
  alignContent: 'start',
  columnGap: 24,
  '@media': { [mobile]: { minHeight: 154, columnGap: 12 } },
})
globalStyle(`${thumbnails} img`, { width: 80, height: 80 })
globalStyle(`${thumbnails} label`, {
  width: '100%',
  display: 'grid',
  placeItems: 'center',
  minHeight: 230,
  padding: 0,
  '@media': { [mobile]: { minHeight: 72 } },
})
export const aside = style({
  display: 'grid',
  gap: 32,
  fontSize: 14,
  lineHeight: '20px',
  '@media': { [mobile]: { gap: 16 } },
})
globalStyle(`${aside} p`, {
  margin: 0,
  paddingBottom: 24,
  borderBottom: `1px solid ${color.border.default}`,
})
globalStyle(`${aside} button`, { fontSize: 15, minHeight: 48, borderRadius: 10 })
globalStyle(`${aside} a`, { textAlign: 'center' })
globalStyle(`${aside} [role=alert]`, { color: color.text.error })
