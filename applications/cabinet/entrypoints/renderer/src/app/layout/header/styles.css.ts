import { style }       from '@vanilla-extract/css'

import { color }       from '@ui/theme/tokens'
import { fontWeights } from '@ui/theme/tokens'

import { mobile }      from '../media.js'

export const bar = style({
  height: 56,
  padding: '0 32px',
  alignItems: 'center',
  gap: 32,
  background: color.surface.navigation,
  '@media': { [mobile]: { padding: '0 16px', gap: 14 } },
})
export const navigation = style({
  alignItems: 'center',
  gap: 32,
  fontWeight: fontWeights.medium,
  fontSize: 14,
  '@media': { [mobile]: { selectors: { '&&': { display: 'none' } } } },
})
export const destination = style({ selectors: { '&&': { color: color.text['on-nav'] } } })
export const member = style({
  color: color.text['on-nav'],
  maxWidth: 'min(30vw,240px)',
  whiteSpace: 'nowrap',
  overflow: 'hidden',
})
export const name = style({
  marginLeft: 16,
  '@media': { [mobile]: { selectors: { '&&': { display: 'none' } } } },
})
