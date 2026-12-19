import { style }      from '@vanilla-extract/css'

import { media }      from '@serenity/theme/tokens'
import { spacing }    from '@serenity/theme/tokens'
import { color }      from '@serenity/theme/tokens'
import { radii }      from '@serenity/theme/tokens'
import { typography } from '@serenity/theme/tokens'
export const launcher = style({
  selectors: {
    'button&': { position: 'fixed', bottom: spacing.g24, right: spacing.g24, zIndex: 12 },
  },
})
export const sheet = style({
  width: 'min(100%, 520px)',
  height: 'min(100%, 640px)',
  padding: spacing.g16,
  background: color.surface.base,
  color: color.text.primary,
  borderRadius: radii.card,
  gap: spacing.g16,
  ...typography.body.md,
  overflowWrap: 'anywhere',
  '@media': { [media.mobile]: { height: '100%', padding: spacing.g12 } },
})
export const bar = style({
  gap: spacing.g8,
  alignItems: 'center',
  justifyContent: 'space-between',
  flexShrink: 0,
})
export const contacts = style({ gap: spacing.g8, overflowY: 'auto', flexGrow: 1 })
export const history = style([contacts, { padding: spacing.g8 }])
const bubble = style({
  padding: spacing.g12,
  maxWidth: '85%',
  borderRadius: radii.menu,
  flexShrink: 0,
})
export const mine = style([bubble, { alignSelf: 'flex-end', background: color.surface.selection }])
export const theirs = style([bubble, { alignSelf: 'flex-start', background: color.surface.panel }])
