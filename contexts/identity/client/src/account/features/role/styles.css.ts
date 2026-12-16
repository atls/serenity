import { style }       from '@vanilla-extract/css'

import { color }       from '@ui/theme/tokens'
import { fonts }       from '@ui/theme/tokens'
import { fontWeights } from '@ui/theme/tokens'
import { fontSizes }   from '@ui/theme/tokens'

const text = {
  fontFamily: fonts.primary,
  fontSize: fontSizes.normal,
  fontWeight: fontWeights.medium,
}

export const field = style({
  display: 'flex',
  background: color.surface.field,
  border: `1px solid ${color.border.control}`,
  borderRadius: 10,
  minHeight: 56,
  width: '100%',
  boxSizing: 'border-box',
  marginBottom: 24,
  selectors: {
    '&[aria-invalid="true"]': {
      borderColor: color.border.error,
      boxShadow: `inset 0 0 0 1px ${color.border.error}`,
      marginBottom: 8,
    },
  },
})
export const option = style({
  position: 'relative',
  display: 'flex',
  flex: 1,
  minWidth: 0,
  cursor: 'pointer',
})
export const choice = style({
  opacity: 0,
  position: 'absolute',
  inset: 0,
  width: '100%',
  height: '100%',
  margin: 0,
  cursor: 'pointer',
})
export const label = style({
  ...text,
  color: color.text.body,
  borderRadius: 9,
  width: '100%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  selectors: {
    [`${choice}:checked + &`]: { background: color.surface.control, color: color.text.inverse },
    [`${choice}:focus-visible + &`]: {
      outline: `2px solid ${color.border.active}`,
      outlineOffset: 3,
    },
  },
})
export const error = style({
  ...text,
  color: color.text.error,
  background: color.surface.error,
  borderRadius: 4,
  padding: '10px 12px',
  marginBottom: 16,
})
