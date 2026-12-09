import type { ReactNode }          from 'react'

import type { StyledButtonProps }  from './types.js'

import { createShouldForwardProp } from '@styled-system/should-forward-prop'
import styled                      from '@emotion/styled'
import { border }                  from 'styled-system'
import { flexbox }                 from 'styled-system'
import { system }                  from 'styled-system'
import { typography }              from 'styled-system'
import { ifProp }                  from 'styled-tools'
import { switchProp }              from 'styled-tools'
import React                       from 'react'

import { divideChildren }          from './utils.js'

const base: any = ({ theme }: any) => ({
  fontFamily: theme.fonts.primary,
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
})

const fill = ifProp('fill', { width: '100%' })

const colors = switchProp('color', ({ theme }: any) => ({
  chicago: {
    background: theme.colors.chicago,
    color: theme.colors.white,
  },
  stormdust: {
    background: theme.colors.stormdust,
    color: theme.colors.white,
  },
  white: {
    border: theme.borders.black,
    color: theme.colors.stardust,
    background: theme.colors.white,
  },
  whiteBlack: {
    color: theme.colors.black,
    background: theme.colors.white,
  },
  chicagolite: {
    background: theme.colors.chicagolite,
    color: theme.colors.white,
  },
}))

const heights = { small: 36, normal: 40, large: 48, huge: 50 } as const

const sizes = ({
  theme,
  size = 'normal',
  equal,
}: StyledButtonProps & { theme: import('@emotion/react').Theme }) => ({
  fontSize: (theme as typeof import('@ui/theme').theme).fontSizes.tiny,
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

interface ButtonProps extends StyledButtonProps {
  [key: string]: any
  children?: ReactNode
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
