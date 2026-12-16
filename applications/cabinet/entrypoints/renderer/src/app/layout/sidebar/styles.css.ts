import { style }       from '@vanilla-extract/css'

import { color }       from '@ui/theme/tokens'
import { fontWeights } from '@ui/theme/tokens'

import { mobile }      from '../media.js'

export const panel = style({
  padding: 20,
  borderRadius: 6,
  border: `1px solid ${color.border.default}`,
  background: color.surface.base,
  '@media': { [mobile]: { gridRow: 1, padding: 16 } },
})
export const account = style({
  alignItems: 'center',
  gap: 14,
  borderBottom: `1px solid ${color.border.default}`,
  paddingBottom: 16,
})
export const identity = style({ minWidth: 0, overflowWrap: 'anywhere' })
export const fullName = style({ fontWeight: fontWeights.bold })
export const role = style({ color: color.text.body, fontSize: 14, marginTop: 3 })
export const menu = style({
  flexDirection: 'column',
  gap: 15,
  paddingTop: 16,
  '@media': { [mobile]: { flexDirection: 'row', flexWrap: 'wrap', fontSize: 14, gap: 12 } },
})
