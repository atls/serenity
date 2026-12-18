import type { InputShape } from '@atls-ui-parts/input'

import { style }           from '@vanilla-extract/css'
import { globalStyle }     from '@vanilla-extract/css'

import { spacing }         from '@serenity/theme/tokens'
import { media }           from '@serenity/theme/tokens'
import { typography }      from '@serenity/theme/tokens'
import { color }           from '@serenity/theme/tokens'
import { radii }           from '@serenity/theme/tokens'
import { shadows }         from '@serenity/theme/tokens'

const shape = (large: boolean): InputShape => ({
  elevation: large ? 'lg' : 'md',
  className: style({
    minHeight: large ? 64 : 58,
    paddingInline: large ? spacing.g24 : spacing.g20,
    borderRadius: radii.field,
    ...(large ? typography.body.lg : typography.body.sm),
    '@media': { [media.mobile]: { paddingInline: spacing.g16 } },
  }),
})

export const shapes = { large: shape(true), normal: shape(false) }

export const container = style({
  width: '100%',
  minWidth: 0,
})

export const submitButton = style({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  padding: 0,
  background: 'transparent',
  border: 0,
  color: color.text.action,
  cursor: 'pointer',
})

export const dropdownClassName = style({
  backgroundColor: color.surface.base,
  borderRadius: radii.field,
  boxShadow: shadows.codgray,
  boxSizing: 'border-box',
  ...typography.caption,
  zIndex: 100,
  position: 'absolute',
  outline: 'none',
})

globalStyle(`.${container} .rc-select-input`, { width: '100%' })
globalStyle(`.${dropdownClassName}.rc-select-dropdown-hidden`, { display: 'none' })
globalStyle(`.${dropdownClassName} .rc-select-item-option`, {
  padding: `${spacing.g12} ${spacing.g32}`,
  color: color.text.primary,
  cursor: 'pointer',
})
globalStyle(`.${dropdownClassName} .rc-select-item-group`, {
  padding: `${spacing.g16} ${spacing.g32} ${spacing.g8}`,
  color: color.text.label,
  textTransform: 'uppercase',
  ...typography.overline,
})
globalStyle(`.${dropdownClassName} .rc-select-item-option-active`, {
  backgroundColor: color.surface.selection,
  color: color.text.action,
})

export const area = style({ gap: spacing.g16, minWidth: 0 })
export const row = style({
  gap: spacing.g24,
  alignItems: 'baseline',
  marginBottom: spacing.g8,
  ...typography.heading.md,
})
