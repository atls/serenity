import type { LinkAppearance } from '@atls-ui-parts/link'

import { color }               from '@serenity/theme/tokens'

const base = { color: 'currentColor', textDecorationLine: 'none' }
const active = { ...base, textDecorationLine: 'underline' }
const icon = { color: 'currentColor' }
export const appearance: LinkAppearance = {
  text: {
    default: base,
    hover: active,
    focused: active,
    pressed: active,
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
