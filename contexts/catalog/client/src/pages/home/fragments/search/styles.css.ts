import { style }      from '@vanilla-extract/css'

import { spacing }    from '@serenity/theme/tokens'
import { media }      from '@serenity/theme/tokens'
import { typography } from '@serenity/theme/tokens'
import { color }      from '@serenity/theme/tokens'
export const hero = style({
  minHeight: 'calc(100dvh - 120px)',
  width: `min(1120px,100% - ${spacing.g48})`,
  margin: '0 auto',
  justifyContent: 'center',
  gap: spacing.g56,
  paddingBottom: spacing.g28,
  '@media': { [media.mobile]: { gap: spacing.g28 } },
})
export const headline = style({
  color: color.text.title,
  ...typography.display.lg,
  maxWidth: 750,
  '@media': { [media.mobile]: { ...typography.display.sm } },
})
