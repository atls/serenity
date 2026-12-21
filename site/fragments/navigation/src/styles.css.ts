import { style }      from '@vanilla-extract/css'

import { radii }      from '@serenity/theme/tokens'
import { spacing }    from '@serenity/theme/tokens'
import { color }      from '@serenity/theme/tokens'
import { typography } from '@serenity/theme/tokens'
import { media }      from '@serenity/theme/tokens'
export const header = style({
  width: '100%',
  height: 56,
  position: 'sticky',
  top: 0,
  zIndex: 15,
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr) max-content minmax(0, 1fr)',
  justifyItems: 'start',
  alignItems: 'center',
  paddingInline: spacing.g32,
  gap: spacing.g32,
  background: color.surface.navigation,
  color: color.text['on-nav'],
  ...typography.body.sm,
  '@media': {
    [media.navigation]: {
      gridTemplateColumns: 'max-content minmax(0, 1fr)',
      paddingInline: `${spacing.g20} 72px`,
      gap: spacing.g16,
    },
  },
})
export const group = style({
  display: 'flex',
  gap: spacing.g32,
  alignItems: 'center',
  '@media': { [media.navigation]: { display: 'none' } },
})
export const links = style([
  group,
  {
    whiteSpace: 'nowrap',
  },
])
export const right = style({
  marginInlineEnd: spacing.g56,
  justifySelf: 'end',
  minWidth: 0,
  display: 'flex',
  gap: spacing.g24,
  alignItems: 'center',
  '@media': { [media.navigation]: { gap: spacing.g16, marginInlineEnd: 0 } },
})
export const plain = style({
  selectors: { 'a&': { color: color.text['on-nav'] } },
  whiteSpace: 'nowrap',
})
export const login = style({
  selectors: {
    'a&': {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      height: 40,
      borderRadius: radii.large,
      paddingInline: spacing.g20,
    },
  },
  whiteSpace: 'nowrap',
})
export const catalog = style({
  selectors: {
    'button&:is(:hover,:focus-visible,:active):not(:disabled)': { textDecorationLine: 'underline' },
  },
  background: 'transparent',
  padding: 0,
  border: 0,
  color: color.text['on-nav'],
  ...typography.body.sm,
})
export const mobile = style({
  display: 'none',
  '@media': { [media.navigation]: { display: 'flex' } },
})

export const account = style({
  minHeight: 40,
  gap: spacing.g10,
  paddingInline: spacing.g8,
  borderRadius: radii.large,
  color: color.text.primary,
  ...typography.label.md,
})
export const tray = style({
  position: 'absolute',
  top: 56,
  right: 16,
  zIndex: 15,
  background: color.surface.navigation,
  border: `1px solid ${color.border.default}`,
  borderRadius: radii.menu,
  padding: spacing.g24,
  gap: spacing.g22,
  alignItems: 'flex-start',
  maxHeight: 'calc(100dvh - 60px)',
  overflowY: 'auto',
  '@media': { [media.navigation]: { left: 16 } },
})
