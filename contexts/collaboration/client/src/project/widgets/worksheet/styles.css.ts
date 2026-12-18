import { style } from '@vanilla-extract/css'

import { color } from '@serenity/theme/tokens'

export const list = style({ gap: 18, overflowWrap: 'anywhere' })
export const row = style({ gap: 12, gridTemplateColumns: 'minmax(110px,26%) 1fr' })
export const title = style({ color: color.text.body })
export const value = style({ color: color.text.primary })
