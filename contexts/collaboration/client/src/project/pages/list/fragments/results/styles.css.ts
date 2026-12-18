import { style }      from '@vanilla-extract/css'

import { spacing }    from '@serenity/theme/tokens'
import { color }      from '@serenity/theme/tokens'
import { typography } from '@serenity/theme/tokens'
import { radii }      from '@serenity/theme/tokens'
import { media }      from '@serenity/theme/tokens'

export const row = style({
  padding: spacing.g24,
  gap: spacing.g8,
  background: color.surface.base,
  borderRadius: radii.menu,
  '@media': { [media.mobile]: { padding: spacing.g12 } },
})
export const customer = style({
  alignSelf: 'flex-start',
  alignItems: 'center',
  maxWidth: '100%',
  gap: spacing.g12,
  padding: spacing.g8,
  paddingRight: spacing.g32,
  background: color.surface.selection,
  borderRadius: radii.identity,
})
export const person = style({ ...typography.label.lg, color: color.text.primary })
export const line = style({ alignItems: 'baseline', flexWrap: 'wrap', gap: spacing.g12 })
export const name = style({
  selectors: { 'a&': { ...typography.title.lg, color: color.text.title } },
})
export const price = style({ ...typography.title.lg, color: color.text.action })
export const address = style({ marginLeft: 'auto', ...typography.label.md })
