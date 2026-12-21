import { style }      from '@vanilla-extract/css'

import { spacing }    from '@serenity/theme/tokens'
import { color }      from '@serenity/theme/tokens'
import { radii }      from '@serenity/theme/tokens'
import { typography } from '@serenity/theme/tokens'
import { media }      from '@serenity/theme/tokens'
import { motion }     from '@serenity/theme/tokens'

export const address = style({ width: '100%', display: 'grid', gap: spacing.g10 })
export const caption = style({ ...typography.label.md, color: color.text.primary })
export const parts = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0,1fr) 32px minmax(0,1fr)',
  alignItems: 'center',
  background: color.surface.field,
  borderRadius: radii.field,
  boxShadow: `inset 0 0 0 1px ${color.border.control}`,
  '@media': { [media.motion]: motion.control },
  selectors: {
    '&:hover:not(:focus-within):not(:has(:disabled))': {
      boxShadow: `inset 0 0 0 1px ${color.surface.control}`,
    },
    '&:has(:disabled)': {
      backgroundColor: color.surface.subtle,
      boxShadow: `inset 0 0 0 1px ${color.border.muted}`,
    },
  },
  ':focus-within': { boxShadow: `inset 0 0 0 2px ${color.border.active}` },
})
export const segment = style({ width: '100%', minWidth: 0 })
export const divider = style({
  display: 'grid',
  textAlign: 'center',
  height: 32,
  width: 32,
  borderRadius: radii.chip,
  background: color.surface.selection,
  color: color.text.action,
  ...typography.label.lg,
  placeItems: 'center',
})
