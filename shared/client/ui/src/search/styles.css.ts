import type { InputShape } from '@atls-ui-parts/input'

import { style }           from '@vanilla-extract/css'
import { globalStyle }     from '@vanilla-extract/css'

import { typography }      from '@serenity/theme/tokens'
import { color }           from '@serenity/theme/tokens'
import { fonts }           from '@serenity/theme/tokens'
import { fontSizes }       from '@serenity/theme/tokens'
import { fontWeights }     from '@serenity/theme/tokens'
import { radii }           from '@serenity/theme/tokens'
import { shadows }         from '@serenity/theme/tokens'

const shape = (large: boolean): InputShape => ({
  elevation: large ? 'lg' : 'md',
  className: style({
    minHeight: large ? 64 : 58,
    paddingInline: 16,
    borderRadius: radii.field,
    fontFamily: fonts.primary,
    fontSize: large ? fontSizes.regular : fontSizes.normal,
    fontWeight: fontWeights.medium,
    '@media': { '(min-width: 40em)': { paddingInline: large ? 24 : 20 } },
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
  fontFamily: fonts.primary,
  fontWeight: fontWeights.semiBold,
  fontSize: fontSizes.tiny,
  zIndex: 100,
  position: 'absolute',
  outline: 'none',
})

globalStyle(`.${container} .rc-select-input`, { width: '100%' })
globalStyle(`.${dropdownClassName}.rc-select-dropdown-hidden`, { display: 'none' })
globalStyle(`.${dropdownClassName} .rc-select-item-option`, {
  padding: '12px 32px',
  color: color.text.primary,
  cursor: 'pointer',
})
globalStyle(`.${dropdownClassName} .rc-select-item-group`, {
  padding: '16px 32px 8px',
  color: color.text.label,
  textTransform: 'uppercase',
  letterSpacing: 2,
})
globalStyle(`.${dropdownClassName} .rc-select-item-option-active`, {
  backgroundColor: color.surface.selection,
  color: color.text.action,
})

export const area = style({ gap: 16, minWidth: 0 })
export const row = style({
  gap: 24,
  alignItems: 'baseline',
  marginBottom: 8,
  ...typography.heading.md,
})
