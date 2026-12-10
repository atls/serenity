import type { ComponentProps } from 'react'
import type { ComponentRef }   from 'react'

import styled                  from '@emotion/styled'
import { createElement }       from 'react'
import { forwardRef }          from 'react'
import { border }              from 'styled-system'
import { color }               from 'styled-system'
import { styleFn }             from 'styled-system'
import { typography }          from 'styled-system'
import { switchProp }          from 'styled-tools'

import { AddonProps }          from './types.js'

const base: styleFn = () => ({
  display: 'flex',
  alignItems: 'center',
  boxSizing: 'border-box',
})

const size: styleFn = switchProp('size', ({ theme }: any) => ({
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

const position: styleFn = switchProp('position', () => ({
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

const BaseAddon = styled.span<AddonProps | any>(base, typography, border, color, size, position)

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
