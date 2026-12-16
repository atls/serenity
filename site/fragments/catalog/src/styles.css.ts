import { style }      from '@vanilla-extract/css'

import { color }      from '@ui/theme/tokens'
import { media }      from '@ui/theme/tokens'
import { typography } from '@ui/theme/tokens'

export const groups = style({
  width: '100%',
  boxSizing: 'border-box',
  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))',
  alignContent: 'start',
  padding: '60px 40px',
  gap: 32,
  background: color.surface.page,
  '@media': { [media.mobile]: { padding: 20, gap: 24 } },
})

export const group = style({
  ...typography.body.md,
  alignItems: 'flex-start',
  gap: 12,
  overflowWrap: 'anywhere',
})

export const title = style({
  ...typography.title.lg,
  color: color.text.title,
  marginBottom: 8,
})
