import type { ComponentProps }  from 'react'
import type { ColorProps }      from 'styled-system'
import type { SpaceProps }      from 'styled-system'
import type { TypographyProps } from 'styled-system'

import styled                   from '@emotion/styled'
import { createElement }        from 'react'
import { forwardRef }           from 'react'
import { color }                from 'styled-system'
import { space }                from 'styled-system'
import { system }               from 'styled-system'
import { typography }           from 'styled-system'

type TextProps = SpaceProps &
  Omit<TypographyProps, 'fontWeight'> &
  Omit<ColorProps, 'color'> & {
    fontWeight?: TypographyProps['fontWeight'] | 'medium' | 'semiBold'
    color?: ColorProps['color']
    wordBreak?: string
    whiteSpace?: string
    textTransform?: string
    textOverflow?: string
    cursor?: string
  }

const StyledText = styled.span<TextProps>(
  system({
    wordBreak: true,
    whiteSpace: true,
    textTransform: true,
    textOverflow: true,
    cursor: true,
  }),
  color,
  space,
  typography
)

export const Text = forwardRef<HTMLSpanElement, ComponentProps<typeof StyledText>>((props, ref) =>
  createElement(StyledText, {
    ...props,
    fontFamily: props.fontFamily ?? 'primary',
    fontWeight: props.fontWeight ?? 'normal',
    fontSize: props.fontSize ?? 'normal',
    ref,
  }))
