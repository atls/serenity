import { style }   from '@vanilla-extract/css'

import { spacing } from '@serenity/theme/tokens'

export const more = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit,minmax(160px,1fr))',
  gap: spacing.g16,
})
