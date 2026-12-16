import { style }      from '@vanilla-extract/css'

import { radii }      from '@ui/theme/tokens'
import { media }      from '@ui/theme/tokens'
import { color }      from '@ui/theme/tokens'
import { typography } from '@ui/theme/tokens'

export const bar = style({
  position: 'sticky',
  top: 0,
  zIndex: 12,
  alignItems: 'center',
  gap: 32,
  padding: '0 32px',
  height: 56,
  background: color.surface.navigation,
  color: color.text['on-nav'],
  '@media': { [media.mobile]: { gap: 14, padding: '0 16px' } },
})

export const destinations = style({
  ...typography.label.lg,
  alignItems: 'center',
  gap: 'min(2vw, 32px)',
  '@media': { [media.mobile]: { selectors: { '&&': { display: 'none' } } } },
})
export const destination = style({ selectors: { '&&': { color: color.text['on-nav'] } } })
export const account = style({ marginLeft: 'auto', minWidth: 0, alignItems: 'center', gap: 12 })
export const profile = style([destinations, { minWidth: 0 }])
export const name = style({
  maxWidth: 'min(14vw, 180px)',
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
})
export const actions = style({
  padding: 12,
  gap: 8,
  background: color.surface.base,
  borderRadius: radii.medium,
  border: `1px solid ${color.surface.line}`,
})
export const drawer = style({
  gap: 16,
  padding: 20,
  minHeight: '100vh',
  background: color.surface.navigation,
  color: color.text['on-nav'],
  ...typography.body.md,
})

export const square = style({
  width: 44,
  height: 44,
  borderRadius: radii.extra,
  padding: 0,
  selectors: { '&&': { display: 'none' } },
  '@media': { [media.mobile]: { selectors: { '&&': { display: 'inline-flex' } } } },
})
export const bars = style({
  display: 'block',
  width: 20,
  height: 10,
  borderBlock: '2px solid currentColor',
  boxSizing: 'border-box',
})
