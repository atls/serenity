import type { ButtonAppearanceStates } from '@atls-ui-parts/button'
import type { ButtonColors }           from '@atls-ui-parts/button'

import { color }                       from '@serenity/theme/tokens'
import { primaryAction }               from '@serenity/theme/tokens'
import { disabledAction }              from '@serenity/theme/tokens'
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
  disabled: disabledAction,
})

export const primary: ButtonAppearanceStates = primaryAction
export const secondary = appearance(muted, primary.default, primary.pressed)
export const quiet = appearance(
  { ...muted, background: 'transparent' },
  { ...muted, background: color.surface.selection },
  { ...muted, background: color.surface.divider }
)
