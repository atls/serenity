import type { LinkAppearance } from '@atls-ui-parts/link'

import { color }               from '@serenity/theme/tokens'

const base = { color: 'currentColor', textDecorationLine: 'none' }
const active = { color: color.surface.control, textDecorationLine: 'underline' }
const icon = { color: 'currentColor' }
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
