import type { theme as serenityTheme } from '@ui/theme'

import styled                          from '@emotion/styled'
import React                           from 'react'

const Container = styled.label(
  ({ theme }) =>
    ({
      display: 'flex',
      position: 'relative',
      paddingLeft: 23,
      cursor: 'pointer',
      userSelect: 'none',
      '&:hover input ~ div': {
        backgroundColor: (theme as typeof serenityTheme).colors.mountainmist,
      },
      '& input:checked ~ div': {
        backgroundColor: (theme as typeof serenityTheme).colors.mountainmist,
      },
      '& input:checked ~ div:after': {
        display: 'block',
      },
    }) as const
)

const Input = styled.input({
  position: 'absolute',
  opacity: 0,
  cursor: 'pointer',
  height: 0,
  width: 0,
})

const CheckMark = styled.div(
  ({ theme }) =>
    ({
      position: 'absolute',
      top: 0,
      left: 0,
      width: 18,
      height: 18,
      boxSizing: 'border-box',
      borderRadius: (theme as typeof serenityTheme).radii.small,
      backgroundColor: (theme as typeof serenityTheme).colors.alto,
      '&:after': {
        content: '""',
        position: 'absolute',
        display: 'none',
        left: 6,
        top: 1,
        width: 5,
        height: 10,
        border: 'solid white',
        borderWidth: '0 2px 2px 0',
        transform: 'rotate(45deg)',
      },
    }) as const
)

export const Checkbox = ({ children, ...props }: React.InputHTMLAttributes<HTMLInputElement>) => (
  <Container>
    {children}
    <Input type='checkbox' {...props} />
    <CheckMark />
  </Container>
)
