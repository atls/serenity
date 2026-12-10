import type { Key }               from 'react'
import type { ImgHTMLAttributes } from 'react'
import type { LayoutProps }       from 'styled-system'
import type { SpaceProps }        from 'styled-system'

import styled                     from '@emotion/styled'
import { createElement }          from 'react'
import { layout }                 from 'styled-system'
import { space }                  from 'styled-system'
import { system }                 from 'styled-system'

interface ImageProps
  extends SpaceProps, Omit<ImgHTMLAttributes<any>, 'height' | 'width'>, LayoutProps {
  pointerEvents?: string
  cursor?: string
  height?: any
  key?: Key
  width?: any
}

const StyledImage = styled.img<any>(
  system({
    pointerEvents: true,
    cursor: true,
  }),
  layout,
  space
)

export const Image = (props: Partial<ImageProps>) => createElement(StyledImage, { ...props })
