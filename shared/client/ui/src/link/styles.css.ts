import { style }               from '@vanilla-extract/css'
import { globalStyle }         from '@vanilla-extract/css'
import { assignVars }          from '@vanilla-extract/css'
import { createThemeContract } from '@vanilla-extract/css'
import { styleVariants }       from '@vanilla-extract/css'

import { color }               from '@serenity/theme/tokens'
import { axes }                from '@serenity/theme/tokens'
import { typography }          from '@serenity/theme/tokens'
import { motion }              from '@serenity/theme/tokens'
import { media }               from '@serenity/theme/tokens'

import { actions }             from './appearance.js'

export const link = style({
  color: color.text.link,
  '@media': { [media.motion]: motion.control },
  selectors: { "&[aria-current='page']": { fontWeight: axes.weight.semiBold } },
})

const paint = { background: null, content: null, border: null }
globalStyle(`a.${link} > span`, {
  '@media': { [media.motion]: motion.control, [media.reducedMotion]: { transition: 'none' } },
})
const vars = createThemeContract({
  default: paint,
  hover: paint,
  pressed: paint,
  focused: paint,
  disabled: paint,
})
const paintStyle = (state: typeof vars.default) => ({
  backgroundColor: state.background,
  color: state.content,
  borderColor: state.border,
})
const action = style({
  ...typography.control.action,
  ...paintStyle(vars.default),
  selectors: {
    '&:hover:not([aria-disabled=true])': paintStyle(vars.hover),
    '&:focus-visible:not(:hover):not([aria-disabled=true])': paintStyle(vars.focused),
    '&:active:not([aria-disabled=true])': paintStyle(vars.pressed),
    '&[aria-disabled=true]': paintStyle(vars.disabled),
  },
})

const icon = style({
  selectors: { '&:active:not([aria-disabled=true])': { backgroundColor: color.surface.divider } },
})

export const controls = {
  ...styleVariants(actions, (states) => [action, { vars: assignVars(vars, states) }]),
  icon,
}
