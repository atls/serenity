import { globalStyle } from '@vanilla-extract/css'
import { style }       from '@vanilla-extract/css'

import { color }       from '@ui/theme/tokens'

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
  color: color.text.action,
  padding: '12px 8px',
  ':focus-within': { outline: `2px solid ${color.border.active}` },
})
globalStyle(`${picker} input`, {
  opacity: 0,
  inset: 0,
  position: 'absolute',
  width: '100%',
  cursor: 'pointer',
})
