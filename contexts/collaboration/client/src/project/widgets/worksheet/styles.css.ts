import { style } from '@vanilla-extract/css'

import { color } from '@ui/theme/tokens'

export const list = style({ gap: 27, paddingBottom: 27, overflowWrap: 'anywhere' })
export const row = style({ gap: 6 })
export const title = style({ color: color.text.body })
export const value = style({ color: color.text.primary })
