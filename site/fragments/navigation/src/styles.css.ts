import { style }      from '@vanilla-extract/css'

import { color }      from '@serenity/theme/tokens'
import { typography } from '@serenity/theme/tokens'
const small = '(max-width: 1000px)'
export const header = style({
  width: '100%',
  height: 56,
  position: 'sticky',
  top: 0,
  zIndex: 15,
  display: 'flex',
  alignItems: 'center',
  paddingInline: 32,
  gap: 32,
  background: color.surface.navigation,
  color: color.text['on-nav'],
  ...typography.label.md,
  '@media': { [small]: { paddingInline: 16, gap: 16 } },
})
export const group = style({
  display: 'flex',
  gap: 32,
  alignItems: 'center',
  '@media': { [small]: { display: 'none' } },
})
export const right = style({
  marginLeft: 'auto',
  display: 'flex',
  gap: 24,
  alignItems: 'center',
  '@media': { [small]: { gap: 16 } },
})
export const plain = style({
  selectors: { 'a&': { color: color.text['on-nav'] } },
  whiteSpace: 'nowrap',
})
export const join = style({
  selectors: {
    'a&': {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      height: 40,
      borderRadius: 20,
      paddingInline: 20,
      color: color.surface['on-control'],
      background: color.surface.control,
      ...typography.label.lg,
    },
  },
  whiteSpace: 'nowrap',
})
export const catalog = style({
  background: 'transparent',
  padding: 0,
  border: 0,
  color: color.text.primary,
  ...typography.label.md,
})
export const mobile = style({ display: 'none', '@media': { [small]: { display: 'flex' } } })

export const account = style({
  minHeight: 40,
  gap: 10,
  paddingInline: 8,
  borderRadius: 20,
  color: color.text.primary,
  ...typography.label.md,
})
export const tray = style({
  position: 'absolute',
  top: 56,
  right: 16,
  zIndex: 15,
  background: color.surface.navigation,
  border: `1px solid ${color.border.default}`,
  borderRadius: 12,
  padding: 24,
  gap: 22,
  alignItems: 'flex-start',
  maxHeight: 'calc(100dvh - 60px)',
  overflowY: 'auto',
  '@media': { [small]: { left: 16 } },
})
