import { style }      from '@vanilla-extract/css'

import { spacing }    from '@serenity/theme/tokens'
import { typography } from '@serenity/theme/tokens'
import { color }      from '@serenity/theme/tokens'
import { radii }      from '@serenity/theme/tokens'

export const shape = style({
  ...typography.title.md,
  minHeight: 44,
  paddingInline: spacing.g16,
  borderRadius: radii.extra,
})
export const secondaryLink = style([
  shape,
  {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    textDecoration: 'none',
    background: color.surface['soft-action'],
    color: color.text.action,
    width: '100%',
    paddingInline: spacing.g12,
    boxSizing: 'border-box',
    ':hover': { background: color.surface.selection },
  },
])

export const menu = style({
  position: 'relative',
  width: 44,
  height: 44,
  borderRadius: radii.circle,
  padding: 0,
  '::before': {
    content: '""',
    position: 'absolute',
    width: 22,
    height: 2,
    background: 'currentColor',
    transform: 'translateY(-4px)',
  },
  '::after': {
    content: '""',
    position: 'absolute',
    width: 22,
    height: 2,
    background: 'currentColor',
    transform: 'translateY(4px)',
  },
  selectors: {
    '&[aria-expanded=true]::before': { transform: 'rotate(45deg)' },
    '&[aria-expanded=true]::after': { transform: 'rotate(-45deg)' },
  },
})
