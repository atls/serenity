import { color } from './variables.js'

const base = {
  background: color.surface.control,
  content: color.text.inverse,
  border: 'transparent',
}

export const disabledAction = {
  background: color.surface.subtle,
  content: color.text.muted,
  border: color.border.muted,
}

export const primaryAction = {
  default: base,
  hover: { ...base, background: color.surface.accent },
  pressed: { ...base, background: color.surface.inverse },
  focused: { ...base, border: color.border.active },
  disabled: disabledAction,
}
