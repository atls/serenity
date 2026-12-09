import type { Theme }                  from '@emotion/react'
import type { ButtonHTMLAttributes }   from 'react'
import type { ElementType }            from 'react'
import type { BackgroundColorProps }   from 'styled-system'
import type { BorderProps }            from 'styled-system'
import type { FlexboxProps }           from 'styled-system'
import type { TypographyProps }        from 'styled-system'
import type { theme as serenityTheme } from '@ui/theme'

import type { StyledButtonProps }      from './types.js'

import { createShouldForwardProp }     from '@styled-system/should-forward-prop'
import styled                          from '@emotion/styled'
import { border }                      from 'styled-system'
import { flexbox }                     from 'styled-system'
import { system }                      from 'styled-system'
import { typography }                  from 'styled-system'
import { ifProp }                      from 'styled-tools'
import { switchProp }                  from 'styled-tools'
import React                           from 'react'

import { divideChildren }              from './utils.js'

const base = ({ theme }: { theme: Theme }) =>
  ({
    fontFamily: (theme as typeof serenityTheme).fonts.primary,
    boxSizing: 'border-box',
    display: 'flex',
    alignItems: 'center',
    whiteSpace: 'nowrap',
    cursor: 'pointer',
    border: 'none',
    outline: 'none',
    padding: 0,
    '&:active': {
      transform: 'scale(0.98)',
    },
  }) as const

const fill = ifProp('fill', { width: '100%' })

const colors = switchProp('color', ({ theme }: { theme: Theme }) => {
  const { colors: palette, borders } = theme as typeof serenityTheme
  return {
    chicago: { background: palette.chicago, color: palette.white },
    stormdust: { background: palette.stormdust, color: palette.white },
    white: { border: borders.black, color: palette.stardust, background: palette.white },
    whiteBlack: { color: palette.black, background: palette.white },
    chicagolite: { background: palette.chicagolite, color: palette.white },
  }
})

const heights = { small: 36, normal: 40, large: 48, huge: 50 } as const

const sizes = ({ theme, size = 'normal', equal }: StyledButtonProps & { theme: Theme }) => ({
  fontSize: (theme as typeof serenityTheme).fontSizes.tiny,
  padding: equal ? 0 : '0px 16px',
  width: equal ? heights[size] : undefined,
  height: heights[size],
})

const bg = system({
  bg: {
    property: 'backgroundColor',
    scale: 'colors',
  },
})

const shouldForwardProp = createShouldForwardProp(['fill', 'size', 'color', 'equal'])

const StyledButton = styled('button', { shouldForwardProp })<StyledButtonProps>(
  base,
  fill,
  sizes,
  colors,
  border,
  typography,
  bg,
  flexbox
)

const ContentPart = styled.span({
  marginRight: '12px',
  display: 'flex',
})

interface ButtonStyleProps
  extends
    StyledButtonProps,
    Omit<BorderProps, keyof StyledButtonProps>,
    Omit<FlexboxProps, keyof StyledButtonProps>,
    Omit<TypographyProps, 'fontWeight'>,
    BackgroundColorProps {
  fontWeight?: TypographyProps['fontWeight'] | 'medium' | 'semiBold'
}

type ButtonProps = ButtonStyleProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonStyleProps> & {
    as?: ElementType
    href?: string
  }

const Button = ({
  borderRadius = 'normal',
  children,
  color = 'white',
  justifyContent = 'center',
  size = 'normal',
  ...props
}: ButtonProps) => (
  <StyledButton
    {...props}
    borderRadius={borderRadius}
    color={color}
    justifyContent={justifyContent}
    size={size}
  >
    {divideChildren(children, ContentPart)}
  </StyledButton>
)

export { Button }
