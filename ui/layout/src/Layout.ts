import type { ComponentProps } from 'react'

import styled                  from '@emotion/styled'
import { createElement }       from 'react'
import { forwardRef }          from 'react'
import { color }               from 'styled-system'
import { flexbox }             from 'styled-system'
import { layout }              from 'styled-system'
import { position }            from 'styled-system'
import { space }               from 'styled-system'
import { system }              from 'styled-system'

const boxSizing = system({
  boxSizing: true,
})

const Flex = styled.div(layout, space, flexbox, position, boxSizing)
const Space = styled.div(layout, space, flexbox, position, color, boxSizing)

export const Column = forwardRef<HTMLDivElement, ComponentProps<typeof Flex>>((props, ref) =>
  createElement(Flex, {
    ...props,
    width: props.width ?? '100%',
    flexDirection: props.flexDirection ?? 'column',
    display: props.display ?? 'flex',
    ref,
  }))

export const Row = forwardRef<HTMLDivElement, ComponentProps<typeof Flex>>((props, ref) =>
  createElement(Flex, {
    ...props,
    width: props.width ?? '100%',
    flexDirection: props.flexDirection ?? 'row',
    display: props.display ?? 'flex',
    ref,
  }))

export const Layout = forwardRef<HTMLDivElement, ComponentProps<typeof Space>>((
  { display = 'flex', ...props },
  ref
) => createElement(Space, { ...props, display, ref }))
