import { style }      from '@vanilla-extract/css'

import { spacing }    from '@serenity/theme/tokens'
import { radii }      from '@serenity/theme/tokens'
import { color }      from '@serenity/theme/tokens'
import { typography } from '@serenity/theme/tokens'
import { media }      from '@serenity/theme/tokens'

export const container = style({
  alignItems: 'center',
  justifyContent: 'center',
  textAlign: 'center',
  background: color.surface.base,
  gap: spacing.g12,
  padding: spacing.g20,
  borderRadius: radii.menu,
  border: `1px solid ${color.border.default}`,
  ...typography.label.md,
  '@media': { [media.mobile]: { border: 'none', padding: spacing.g12 } },
})
export const heading = style({ ...typography.title.lg, color: color.text.title })
export const failure = style([heading, { color: color.text.error }])
