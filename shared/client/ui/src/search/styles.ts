import type { InputAppearanceStates } from '@atls-ui-parts/input'
import type { InputShape }            from '@atls-ui-parts/input'

import { css }                        from '@emotion/css'

import { theme }                      from '@ui/theme'

const { colors, fonts, fontSizes, fontWeights, radii, shadows } = theme

const base = {
  background: colors.white,
  border: 'rgba(0, 0, 0, 0.08)',
  content: colors.black,
  placeholder: colors.silver,
  shadow: shadows.black,
}

export const appearance: InputAppearanceStates = {
  unfilled: base,
  filled: base,
  hover: { ...base, border: colors.silver },
  focused: { ...base, border: colors.stormdust },
  disabled: { ...base, content: colors.silver },
  error: { ...base, border: colors.red },
}

const shape = (large: boolean): InputShape => ({
  elevation: large ? 'lg' : 'md',
  className: css({
    minHeight: large ? 64 : 58,
    paddingInline: 16,
    borderRadius: radii.extra,
    fontFamily: fonts.primary,
    fontSize: large ? fontSizes.regular : fontSizes.normal,
    fontWeight: fontWeights.medium,
    '@media (min-width: 40em)': { paddingInline: large ? 24 : 20 },
  }),
})

export const shapes = { large: shape(true), normal: shape(false) }

export const container = css({
  width: '100%',
  minWidth: 0,
  '& .rc-select-input': { width: '100%' },
})

export const submitButton = css({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  padding: 0,
  background: 'transparent',
  border: 0,
  cursor: 'pointer',
})

export const dropdownClassName = css({
  backgroundColor: colors.white,
  borderRadius: radii.extra,
  boxShadow: shadows.codgray,
  boxSizing: 'border-box',
  fontFamily: fonts.primary,
  fontWeight: fontWeights.semiBold,
  fontSize: fontSizes.tiny,
  zIndex: 100,
  position: 'absolute',
  outline: 'none',
  '&.rc-select-dropdown-hidden': { display: 'none' },
  '& .rc-select-item-option': {
    padding: '12px 32px',
    color: colors.black,
    cursor: 'pointer',
  },
  '& .rc-select-item-group': {
    padding: '16px 32px 8px',
    color: colors.stormdust,
    textTransform: 'uppercase',
    letterSpacing: 2,
  },
  '& .rc-select-item-option-active': {
    backgroundColor: colors.whitesmoke,
    color: colors.chicago,
  },
})
