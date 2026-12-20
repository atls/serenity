import type { ButtonAppearanceStates } from '@atls-ui-parts/button'
import type { ButtonColors }           from '@atls-ui-parts/button'

import { color }                       from '@serenity/theme/tokens'

const base = {
  background: color.surface.control,
  content: color.text.inverse,
  border: 'transparent',
}
const highlighted = { ...base, background: color.surface.accent }
const muted = {
  background: color.surface['soft-action'],
  content: color.text.action,
  border: 'transparent',
}

const appearance = (
  idle: ButtonColors,
  hover: ButtonColors,
  pressed: ButtonColors
): ButtonAppearanceStates => ({
  default: idle,
  hover,
  pressed,
  focused: { ...idle, border: color.border.active },
  disabled: {
    background: color.surface.subtle,
    content: color.text.muted,
    border: color.border.muted,
  },
})

const pressed = { ...base, background: color.surface.inverse }
export const primary = appearance(base, highlighted, pressed)
export const secondary = appearance(muted, base, pressed)
export const quiet = appearance(
  { ...muted, background: 'transparent' },
  { ...muted, background: color.surface.selection },
  { ...muted, background: color.surface.divider }
)
