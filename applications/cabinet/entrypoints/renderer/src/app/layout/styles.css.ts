import { style }      from '@vanilla-extract/css'

import { color }      from '@ui/theme/tokens'
import { media }      from '@ui/theme/tokens'
import { typography } from '@ui/theme/tokens'

export const container = style({
  maxWidth: 1184,
  padding: '44px 32px 80px',
  margin: '0 auto',
  '@media': { [media.mobile]: { padding: '24px 16px 48px' } },
})
export const heading = style({
  color: color.text.title,
  ...typography.display.md,
  marginBottom: 24,
  '@media': { [media.mobile]: { ...typography.display.sm, marginBottom: 16 } },
})
export const grid = style({
  gridTemplateColumns: 'minmax(0,1fr) 264px',
  gap: 24,
  alignItems: 'start',
  '@media': { [media.mobile]: { gridTemplateColumns: '1fr', gap: 18 } },
})
export const body = style({ minWidth: 0, overflowWrap: 'anywhere' })
