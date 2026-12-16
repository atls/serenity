import { style }       from '@vanilla-extract/css'

import { color }       from '@ui/theme/tokens'
import { fontSizes }   from '@ui/theme/tokens'
import { fontWeights } from '@ui/theme/tokens'

import { mobile }      from './media.js'

export const container = style({
  maxWidth: 1184,
  padding: '44px 32px 80px',
  margin: '0 auto',
  '@media': { [mobile]: { padding: '24px 16px 48px' } },
})
export const heading = style({
  color: color.text.title,
  fontSize: fontSizes.massive,
  lineHeight: '44px',
  fontWeight: fontWeights.semiBold,
  marginBottom: 24,
  '@media': { [mobile]: { fontSize: 26, marginBottom: 16 } },
})
export const grid = style({
  gridTemplateColumns: 'minmax(0,1fr) 264px',
  gap: 24,
  alignItems: 'start',
  '@media': { [mobile]: { gridTemplateColumns: '1fr', gap: 18 } },
})
export const body = style({ minWidth: 0, overflowWrap: 'anywhere' })
