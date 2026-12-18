import { style }      from '@vanilla-extract/css'

import { media }      from '@serenity/theme/tokens'
import { spacing }    from '@serenity/theme/tokens'
import { color }      from '@serenity/theme/tokens'
import { typography } from '@serenity/theme/tokens'
import { radii }      from '@serenity/theme/tokens'

export const card = style({
  gap: spacing.g16,
  marginBottom: spacing.g24,
  background: color.surface.base,
  borderRadius: radii.card,
  padding: `${spacing.g16} ${spacing.g16} ${spacing.g28}`,
  '@media': { [media.mobile]: { padding: spacing.g12, gap: spacing.g12 } },
})
export const author = style({ flexGrow: 1, minWidth: 0, gap: spacing.g6 })
export const name = style({
  selectors: { 'a&': { color: color.text.title, ...typography.title.lg } },
})

export const header = style({
  alignItems: 'center',
  alignSelf: 'flex-start',
  maxWidth: '100%',
  gap: spacing.g12,
  padding: spacing.g8,
  borderRadius: radii.identity,
  background: color.surface.selection,
  '@media': { [media.mobile]: { gap: spacing.g8 } },
})
