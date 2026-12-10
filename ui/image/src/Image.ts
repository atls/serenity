import type { Key }               from 'react'
import type { ImgHTMLAttributes } from 'react'
import type { LayoutProps }       from 'styled-system'
import type { SpaceProps }        from 'styled-system'

import styled                     from '@emotion/styled'
import { createElement }          from 'react'
import { layout }                 from 'styled-system'
import { space }                  from 'styled-system'
import { system }                 from 'styled-system'

type NativeImageProps = ImgHTMLAttributes<HTMLImageElement>

interface ImageProps
  extends SpaceProps, Omit<ImgHTMLAttributes<HTMLImageElement>, 'height' | 'width'>, LayoutProps {
  pointerEvents?: string
  cursor?: string
  key?: Key
}

const ImageElement = (props: Omit<NativeImageProps, 'height' | 'width'>) =>
  createElement('img', props)

const StyledImage = styled(ImageElement)<ImageProps>(
  system({
    pointerEvents: true,
    cursor: true,
  }),
  layout,
  space
)

export const Image = (props: Partial<ImageProps>) => createElement(StyledImage, { ...props })
