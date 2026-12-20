import type { InputAppearanceStates } from '@atls-ui-parts/input'

import { color }                      from '@serenity/theme/tokens'
import { shadows }                    from '@serenity/theme/tokens'

const base = {
  background: color.surface.field,
  border: color.border.control,
  content: color.text.primary,
  placeholder: color.text.body,
  shadow: shadows.black,
}

export const appearance: InputAppearanceStates = {
  unfilled: base,
  filled: base,
  hover: { ...base, border: color.surface.control },
  focused: { ...base, border: color.border.active },
  disabled: {
    ...base,
    background: color.surface.subtle,
    border: color.border.muted,
    content: color.text.muted,
    shadow: 'none',
  },
  error: { ...base, border: color.border.error },
}

const transparent = { ...base, background: 'transparent', border: 'transparent', shadow: 'none' }
export const embedded: InputAppearanceStates = {
  unfilled: transparent,
  filled: transparent,
  hover: transparent,
  focused: transparent,
  disabled: transparent,
  error: transparent,
}
