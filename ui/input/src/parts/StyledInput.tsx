import type { ComponentProps }         from 'react'
import type { ComponentRef }           from 'react'
import type { theme as serenityTheme } from '@ui/theme'
import type { styleFn }                from 'styled-system'

import { createShouldForwardProp }     from '@styled-system/should-forward-prop'
import styled                          from '@emotion/styled'
import { createElement }               from 'react'
import { forwardRef }                  from 'react'
import { border as borderStyles }      from 'styled-system'
import { color as colorStyles }        from 'styled-system'
import { typography }                  from 'styled-system'
import { ifProp }                      from 'styled-tools'
import { switchProp }                  from 'styled-tools'

import { offset }                      from './PrefixSuffix.js'

const clear: styleFn = () => ({
  boxSizing: 'border-box',
  outline: 'none',
  border: 'none',
  width: '100%',
})

const base: styleFn = ({ theme }: { theme: typeof serenityTheme }) => ({
  '&::placeholder': {
    color: theme.colors.silver,
  },
})

const size: styleFn = switchProp('size', ({ theme }: { theme: typeof serenityTheme }) => ({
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

const invalid: styleFn = ifProp('invalid', ({ theme }: { theme: typeof serenityTheme }) => ({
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
  borderStyles,
  colorStyles,
  size,
  offset,
  attach,
  invalid
)

const StyledInput = forwardRef<
  ComponentRef<typeof BaseStyledInput>,
  ComponentProps<typeof BaseStyledInput>
>((
  {
    fontFamily = 'primary',
    fontWeight = 'medium',
    borderRadius = 'extra',
    border = 'black',
    color = 'black',
    bg = 'white',
    ...props
  },
  ref
) =>
  createElement(BaseStyledInput, {
    ...props,
    fontFamily,
    fontWeight,
    borderRadius,
    border,
    color,
    bg,
    ref,
  }))

export { StyledInput }
