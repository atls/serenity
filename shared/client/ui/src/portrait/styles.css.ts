import { style }      from '@vanilla-extract/css'

import { radii }      from '@serenity/theme/tokens'
import { color }      from '@serenity/theme/tokens'
import { typography } from '@serenity/theme/tokens'

export const portrait = style({
  borderRadius: radii.circle,
  background: color.surface.avatar,
  color: color.surface.monogram,
  ...typography.heading.md,
  flexShrink: 0,
  alignItems: 'center',
  justifyContent: 'center',
  backgroundSize: 'cover',
  backgroundPosition: 'center',
})
