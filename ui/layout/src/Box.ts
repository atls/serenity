import type { ComponentProps } from 'react'

import styled                  from '@emotion/styled'
import { createElement }       from 'react'
import { forwardRef }          from 'react'
import { border }              from 'styled-system'
import { boxShadow }           from 'styled-system'
import { color }               from 'styled-system'
import { flexbox }             from 'styled-system'
import { layout }              from 'styled-system'
import { position }            from 'styled-system'
import { space }               from 'styled-system'
import { system }              from 'styled-system'

const Base = styled.div(
  system({
    boxSizing: true,
    overflowX: true,
    overflowY: true,
  }),
  layout,
  space,
  color,
  flexbox,
  boxShadow,
  position,
  border
)

export const Box = forwardRef<HTMLDivElement, ComponentProps<typeof Base>>((
  { display = 'flex', boxSizing = 'border-box', ...props },
  ref
) => createElement(Base, { ...props, display, boxSizing, ref }))
