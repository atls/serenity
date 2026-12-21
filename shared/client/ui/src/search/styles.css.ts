import type { InputShape } from '@atls-ui-parts/input'

import { style }           from '@vanilla-extract/css'

import { spacing }         from '@serenity/theme/tokens'
import { media }           from '@serenity/theme/tokens'
import { typography }      from '@serenity/theme/tokens'
import { color }           from '@serenity/theme/tokens'
import { radii }           from '@serenity/theme/tokens'

import { interaction }     from '../input/styles.css.js'

const shape = (large: boolean): InputShape => ({
  elevation: large ? 'lg' : 'md',
  className: style([
    interaction,
    {
      minHeight: large ? 64 : 58,
      paddingInline: large ? spacing.g24 : spacing.g20,
      borderRadius: radii.field,
      ...(large ? typography.control.search : typography.control.field),
      '@media': { [media.mobile]: { paddingInline: spacing.g16 } },
    },
  ]),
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
