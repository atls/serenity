import { style }       from '@vanilla-extract/css'

import { color }       from '@ui/theme/tokens'
import { fontWeights } from '@ui/theme/tokens'
import { fontSizes }   from '@ui/theme/tokens'
import { lineHeights } from '@ui/theme/tokens'

export const list = style({ gap: 27, paddingBottom: 27, overflowWrap: 'anywhere' })
export const row = style({ gap: 6, lineHeight: lineHeights.medium })
export const title = style({ fontWeight: fontWeights.medium, color: color.text.body })
export const value = style({ fontSize: fontSizes.regular, color: color.text.primary })
