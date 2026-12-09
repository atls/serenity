import { createElement, forwardRef } from 'react'
import type { ComponentProps, ComponentRef } from 'react'
import { createShouldForwardProp } from '@styled-system/should-forward-prop'
import { border }                  from 'styled-system'
import { color }                   from 'styled-system'
import { styleFn }                 from 'styled-system'
import { typography }              from 'styled-system'
import { ifProp }                  from 'styled-tools'
import { switchProp }              from 'styled-tools'

import styled                      from '@emotion/styled'

import { offset }                  from './PrefixSuffix.js'

const clear: styleFn = () => ({
  boxSizing: 'border-box',
  outline: 'none',
  border: 'none',
  width: '100%',
})

const base: styleFn = ({ theme }: any) => ({
  '&::placeholder': {
    color: theme.colors.silver,
  },
})

const size: styleFn = switchProp('size', ({ theme }: any) => ({
  normal: {
    fontSize: theme.fontSizes.tiny,
    height: 50,
    paddingLeft: 20,
    paddingRight: 20,
  },
  medium: {
    fontSize: theme.fontSizes.normal,
    height: 58,
    paddingLeft: 24,
    paddingRight: 24,
  },
  large: {
    fontSize: theme.fontSizes.regular,
    height: 64,
    paddingLeft: 28,
    paddingRight: 28,
  },
}))

const attach: styleFn = switchProp('attach', () => ({
  left: {
    borderTopLeftRadius: 0,
    borderBottomLeftRadius: 0,
  },
  right: {
    borderTopRightRadius: 0,
    borderBottomRightRadius: 0,
  },
  both: {
    borderRadius: 0,
  },
}))

const invalid: styleFn = ifProp('invalid', ({ theme }: any) => ({
  borderColor: theme.colors.red,
}))

const shouldForwardProp = createShouldForwardProp([
  'fontFamily',
  'fontWeight',
  'borderRadius',
  'color',
  'onEnter',
  'prefix',
])

const BaseStyledInput = styled('input', { shouldForwardProp })(
    clear,
    base,
    typography,
    border,
    color,
    size,
    offset,
    attach,
    invalid
  )

const StyledInput = forwardRef<ComponentRef<typeof BaseStyledInput>, ComponentProps<typeof BaseStyledInput>>(
  ({ fontFamily = 'primary', fontWeight = 'medium', borderRadius = 'extra', border = 'black', color = 'black', bg = 'white', ...props }, ref) =>
    createElement(BaseStyledInput, { ...props, fontFamily, fontWeight, borderRadius, border, color, bg, ref })
)

export { StyledInput }
