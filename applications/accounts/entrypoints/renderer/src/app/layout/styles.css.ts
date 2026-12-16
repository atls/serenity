import { style }       from '@vanilla-extract/css'
import { globalStyle } from '@vanilla-extract/css'

import { color }       from '@ui/theme/tokens'
import { typography }  from '@ui/theme/tokens'
import { media }       from '@ui/theme/tokens'

export const page = style({
  minHeight: '100vh',
  gridTemplateRows: 'auto 1fr',
  ...typography.body.md,
  padding: '32px 16px 88px',
  boxSizing: 'border-box',
  background: `linear-gradient(170deg, ${color.surface.selection} 0, ${color.surface.page} 140px)`,
})
export const header = style({
  alignItems: 'center',
  justifyContent: 'center',
  gap: 12,
  flexWrap: 'wrap',
})
export const theme = style({
  position: 'absolute',
  right: 32,
  '@media': { [media.compact]: { position: 'static' } },
})
export const card = style({
  width: 'min(464px,100%)',
  minWidth: 0,
  gridTemplateColumns: 'minmax(0, 1fr)',
  gap: 20,
  color: color.text.primary,
  '@media': { [media.compact]: { padding: 20 } },
  boxSizing: 'border-box',
  margin: '32px auto',
  alignSelf: 'center',
  background: color.surface.base,
  padding: '28px 32px',
  borderRadius: 16,
  border: `1px solid ${color.border.default}`,
})
globalStyle('body', { margin: 0 })
export const failure = style({ gap: 20, ...typography.heading.md, color: color.text.title })
