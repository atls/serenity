import type { InputAppearanceStates } from '@atls-ui-parts/input'

import { color }                      from '@ui/theme/tokens'
import { shadows }                    from '@ui/theme/tokens'

const base = {
  background: color.surface.field,
  border: color.border.control,
  content: color.text.primary,
  placeholder: color.text.muted,
  shadow: shadows.black,
}

export const appearance: InputAppearanceStates = {
  unfilled: base,
  filled: base,
  hover: { ...base, border: color.border.strong },
  focused: { ...base, border: color.border.active },
  disabled: { ...base, content: color.text.muted },
  error: { ...base, border: color.border.error },
}
