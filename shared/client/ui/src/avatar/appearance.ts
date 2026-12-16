import type { AvatarAppearance } from '@atls-ui-parts/avatar'

import { color }                 from '@ui/theme/tokens'

const frame = { borderColor: 'transparent', shadow: 'none', opacity: '1' }
const fallback = { backgroundColor: color.surface.avatar, color: color.text.body }

export const appearance: AvatarAppearance = {
  box: { default: frame, hover: frame, focused: frame, pressed: frame, disabled: frame },
  fallback: {
    default: fallback,
    hover: fallback,
    focused: fallback,
    pressed: fallback,
    disabled: fallback,
  },
  loading: {
    backgroundColor: color.surface.avatar,
    progress: {
      box: { backgroundColor: 'transparent', shadow: 'none' },
      track: { color: color.surface.track },
      indicator: { background: color.surface.control },
      label: { color: color.text.primary },
    },
  },
}
