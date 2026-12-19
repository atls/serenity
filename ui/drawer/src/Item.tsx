import type { ReactNode }              from 'react'
import type { theme as serenityTheme } from '@ui/theme'

import styled                          from '@emotion/styled'
import React                           from 'react'

interface ItemProps {
  href?: string
  children?: ReactNode
  icon?: ReactNode
  onClick?: () => void
}

const StyledItem = styled.a(
  ({ theme }) =>
    ({
      width: '100%',
      position: 'relative',
      boxSizing: 'border-box',
      padding: '20px',
      borderBottom: (theme as typeof serenityTheme).borders.mercury,
      fontSize: (theme as typeof serenityTheme).fontSizes.extra,
      color: (theme as typeof serenityTheme).colors.stormdust,
      '&::first-letter': {
        textTransform: 'uppercase',
      },
    }) as const
)

const StyledIcon = styled.div({
  display: 'flex',
  alignItems: 'center',
  position: 'absolute',
  height: '100%',
  top: 0,
  right: 20,
})

export const Item = ({ href, children, icon, onClick, ...props }: ItemProps) => (
  <StyledItem {...props} href={href} onClick={onClick}>
    {children}
    {icon && <StyledIcon>{icon}</StyledIcon>}
  </StyledItem>
)
