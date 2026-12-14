import type { ComponentProps }         from 'react'
import type { ComponentRef }           from 'react'
import type { BorderProps }            from 'styled-system'
import type { ColorProps }             from 'styled-system'
import type { TypographyProps }        from 'styled-system'
import type { theme as serenityTheme } from '@ui/theme'
import type { styleFn }                from 'styled-system'

import type { AddonProps }             from './types.js'

import styled                          from '@emotion/styled'
import { createElement }               from 'react'
import { forwardRef }                  from 'react'
import { border as borderStyles }      from 'styled-system'
import { color as colorStyles }        from 'styled-system'
import { typography }                  from 'styled-system'
import { switchProp }                  from 'styled-tools'

const base: styleFn = () => ({
  display: 'flex',
  alignItems: 'center',
  boxSizing: 'border-box',
})

const size: styleFn = switchProp('size', ({ theme }: { theme: typeof serenityTheme }) => ({
  normal: {
    fontSize: theme.fontSizes.tiny,
    paddingRight: 20,
    paddingLeft: 20,
    height: 50,
  },
  medium: {
    fontSize: theme.fontSizes.normal,
    paddingRight: 24,
    paddingLeft: 24,
    height: 58,
  },
  large: {
    fontSize: theme.fontSizes.regular,
    paddingRight: 28,
    paddingLeft: 28,
    height: 64,
  },
}))

const positionStyles: styleFn = switchProp('position', () => ({
  before: {
    borderBottomRightRadius: 0,
    borderTopRightRadius: 0,
    borderRightWidth: 0,
  },
  after: {
    borderBottomLeftRadius: 0,
    borderTopLeftRadius: 0,
    borderLeftWidth: 0,
  },
}))

const BaseAddon = styled.span<AddonProps & BorderProps & ColorProps & TypographyProps>(
  base,
  typography,
  borderStyles,
  colorStyles,
  size,
  positionStyles
)

const Addon = forwardRef<ComponentRef<typeof BaseAddon>, ComponentProps<typeof BaseAddon>>((
  {
    position = 'before',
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
  createElement(BaseAddon, {
    ...props,
    position,
    fontFamily,
    fontWeight,
    borderRadius,
    border,
    color,
    bg,
    ref,
  }))

export { Addon }
