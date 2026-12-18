import { style }      from '@vanilla-extract/css'

import { typography } from '@serenity/theme/tokens'
import { color }      from '@serenity/theme/tokens'
export const hero = style({
  minHeight: 'calc(100dvh - 120px)',
  width: 'min(1120px,100% - 48px)',
  margin: '0 auto',
  justifyContent: 'center',
  gap: 56,
  paddingBottom: 28,
  '@media': { '(max-width:640px)': { gap: 28 } },
})
export const headline = style({
  color: color.text.title,
  ...typography.display.lg,
  maxWidth: 750,
  '@media': { '(max-width:640px)': { ...typography.display.sm } },
})
