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
  columnGap: 24,
  rowGap: 16,
  gridTemplateRows: 'auto 1fr',
  alignItems: 'start',
  boxSizing: 'border-box',
  maxWidth: 1200,
  padding: '44px 40px 80px',
  margin: '0 auto',
  '@media': {
    [mobile]: {
      gridTemplateColumns: 'minmax(0,1fr)',
      gridTemplateRows: 'auto',
      padding: '24px 20px 48px',
    },
  },
})
export const results = style({ minWidth: 0 })
export const sidebar = style({
  minWidth: 0,
  gridColumn: 2,
  gridRow: '1 / span 2',
  '@media': { [mobile]: { gridColumn: '1', gridRow: 'auto' } },
})
export const content = style({ minWidth: 0, gridColumn: 1 })
globalStyle(`${sidebar} h2`, {
  margin: '0 0 16px',
  fontSize: 18,
  lineHeight: '32px',
  color: color.text.title,
})
globalStyle(`${sidebar} details`, { borderBottom: `1px solid ${color.border.default}` })
globalStyle(`${sidebar} summary`, {
  cursor: 'pointer',
  paddingBlock: 12,
  overflowWrap: 'anywhere',
  fontWeight: 500,
})
globalStyle(`${sidebar} details[open]`, { paddingBottom: 12 })
globalStyle(`${sidebar} button`, {
  display: 'block',
  width: '100%',
  marginTop: 4,
  whiteSpace: 'normal',
  height: 'auto',
  textAlign: 'left',
  overflowWrap: 'anywhere',
})
globalStyle(`${sidebar} button span`, { whiteSpace: 'normal', overflowWrap: 'anywhere' })
export const status = style({
  padding: '20px 16px',
  background: color.surface.base,
  borderRadius: 16,
  overflowWrap: 'anywhere',
})
globalStyle(`${status} p`, { lineHeight: '24px', margin: '0 0 14px' })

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
