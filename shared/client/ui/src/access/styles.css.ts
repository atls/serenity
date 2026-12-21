import { style }      from '@vanilla-extract/css'

import { spacing }    from '@serenity/theme/tokens'
import { effects }    from '@serenity/theme/tokens'
import { media }      from '@serenity/theme/tokens'
import { color }      from '@serenity/theme/tokens'
import { typography } from '@serenity/theme/tokens'
import { radii }      from '@serenity/theme/tokens'
export const frame = style({
  minHeight: '100dvh',
  display: 'flex',
  flexDirection: 'column',
  background: color.surface.account,
})
export const mast = style({
  position: 'relative',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  minHeight: 126,
  background: effects.account,
  '@media': { [media.mobile]: { minHeight: 88 } },
})
export const content = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr)',
  flexGrow: 1,
  alignItems: 'center',
  justifyItems: 'center',
  padding: spacing.g24,
  width: '100%',
})
export const card = style({
  background: color.surface.base,
  width: '100%',
  maxWidth: 464,
  minWidth: 0,
  borderRadius: radii.card,
  border: `1px solid ${color.border.default}`,
  alignItems: 'stretch',
  paddingBlock: spacing.g40,
  paddingInline: 60,
  color: color.text.title,
  ...typography.body.md,
  '@media': { [media.mobile]: { background: 'transparent', padding: 0, border: 0, maxWidth: 342 } },
})
export const heading = style({
  selectors: {
    'h1&': { textAlign: 'center', margin: `0 0 ${spacing.g24}`, ...typography.display.sm },
  },
})
