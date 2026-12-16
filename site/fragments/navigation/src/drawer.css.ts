import { globalStyle } from '@vanilla-extract/css'
import { style }       from '@vanilla-extract/css'

import { color }       from '@ui/theme/tokens'
import { fonts }       from '@ui/theme/tokens'
import { fontSizes }   from '@ui/theme/tokens'

export const panel = style({
  minHeight: '100dvh',
  boxSizing: 'border-box',
  paddingBlock: 20,
  background: color.surface.navigation,
  color: color.text['on-nav'],
  fontFamily: fonts.primary,
  fontSize: fontSizes.extra,
})
globalStyle(`${panel} summary, ${panel} > a, ${panel} details a`, {
  padding: 20,
  display: 'block',
  color: 'inherit',
  textDecoration: 'none',
  borderBottom: `1px solid ${color.border.default}`,
  cursor: 'pointer',
  overflowWrap: 'anywhere',
})
globalStyle(`${panel} summary`, { display: 'list-item', listStylePosition: 'inside' })
globalStyle(`${panel} details details`, { paddingInlineStart: 20, fontSize: fontSizes.regular })
globalStyle(`${panel} details details summary`, { fontWeight: 600 })
globalStyle(`${panel} a:hover, ${panel} summary:hover`, {
  color: color.text.action,
  background: color.surface.selection,
})
