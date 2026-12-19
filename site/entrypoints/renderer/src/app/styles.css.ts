import { style }      from '@vanilla-extract/css'

import { color }      from '@serenity/theme/tokens'
import { typography } from '@serenity/theme/tokens'
export const shell = style({
  minHeight: '100dvh',
  display: 'flex',
  flexDirection: 'column',
  color: color.text.primary,
  background: color.surface.page,
  ...typography.body.md,
})
export const content = style({ flexGrow: 1, flexDirection: 'column', width: '100%' })
