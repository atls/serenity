import { style }      from '@vanilla-extract/css'

import { color }      from '@ui/theme/tokens'
import { typography } from '@ui/theme/tokens'

export const failure = style({
  ...typography.heading.md,
  color: color.text.title,
  justifyItems: 'center',
  padding: '20vh 20px 0',
  gap: 24,
  textAlign: 'center',
})
