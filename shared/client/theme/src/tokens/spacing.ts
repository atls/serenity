import { space }            from '@atls-ui/theme'
import { spacing as scale } from '@atls-ui/theme'

export const spacing = {
  ...space,
  g18: '18px',
  g20: scale.component.xl2,
  g28: '28px',
  g36: '36px',
  g40: scale.layout.xs2,
  g48: scale.layout.xs,
  g56: '56px',
} as const
