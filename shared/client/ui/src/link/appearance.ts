import type { LinkAppearance } from '@atls-ui-parts/link'

import { color }               from '@serenity/theme/tokens'
import { primaryAction }       from '@serenity/theme/tokens'
import { disabledAction }      from '@serenity/theme/tokens'

const base = { color: 'currentColor', textDecorationLine: 'none' }
const active = { color: color.surface.control, textDecorationLine: 'underline' }
const icon = { color: 'currentColor' }
const transparent = { background: 'transparent', border: 'transparent' }
const navigation = { ...transparent, content: color.text['on-nav'] }
const highlighted = { ...transparent, content: active.color }

export const navigationAction = {
  default: navigation,
  hover: highlighted,
  focused: highlighted,
  pressed: { ...transparent, content: color.text.primary },
  disabled: { ...transparent, content: color.text.muted },
}

export const appearance: LinkAppearance = {
  text: {
    default: base,
    hover: active,
    focused: active,
    pressed: { ...active, color: color.text.primary },
    disabled: { ...base, color: color.text.muted },
  },
  icon: {
    default: icon,
    hover: icon,
    focused: icon,
    pressed: icon,
    disabled: { color: color.text.muted },
  },
}

export const control: LinkAppearance = {
  ...appearance,
  text: { ...appearance.text, hover: base, focused: base, pressed: base },
}

export const underlined: LinkAppearance = {
  ...appearance,
  text: { ...appearance.text, default: { ...base, textDecorationLine: 'underline' } },
}

const outline = {
  background: color.surface.base,
  content: color.text.action,
  border: color.border.control,
}

export const actions = {
  primary: primaryAction,
  secondary: {
    default: outline,
    hover: { ...outline, background: color.surface.selection, border: color.border.active },
    pressed: { ...primaryAction.default, border: color.border.active },
    focused: outline,
    disabled: disabledAction,
  },
}
