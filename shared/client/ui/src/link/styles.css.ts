import { style }             from '@vanilla-extract/css'

import { color }             from '@serenity/theme/tokens'
import { axes }              from '@serenity/theme/tokens'
import { typography }        from '@serenity/theme/tokens'
import { motion }            from '@serenity/theme/tokens'
import { media }             from '@serenity/theme/tokens'

import { primary as button } from '../button/appearance.js'

export const link = style({
  color: color.text.link,
  '@media': { [media.motion]: motion.control },
  selectors: { "&[aria-current='page']": { fontWeight: axes.weight.semiBold } },
})

const primary = style({
  ...typography.control.action,
  backgroundColor: button.default.background,
  color: button.default.content,
  selectors: {
    '&:hover:not([aria-disabled=true])': { backgroundColor: button.hover.background },
    '&:active:not([aria-disabled=true])': { backgroundColor: button.pressed.background },
    '&[aria-disabled=true]': { backgroundColor: button.disabled.background },
  },
})

const secondary = style({
  ...typography.control.action,
  backgroundColor: color.surface.base,
  color: color.text.action,
  selectors: {
    '&:hover:not([aria-disabled=true])': {
      backgroundColor: color.surface.selection,
      borderColor: color.border.active,
    },
    '&:active:not([aria-disabled=true])': {
      backgroundColor: color.surface.control,
      color: color.text.inverse,
    },
    '&[aria-disabled=true]': {
      backgroundColor: button.disabled.background,
      borderColor: button.disabled.border,
    },
  },
})

const icon = style({
  selectors: { '&:active:not([aria-disabled=true])': { backgroundColor: color.surface.divider } },
})

export const actions = { primary, secondary, icon }
