'use client'

import type { ReactNode }              from 'react'
import type { theme as serenityTheme } from '@ui/theme'

import styled                          from '@emotion/styled'
import { usePathname }                 from 'next/navigation.js'
import React                           from 'react'

import { Link }                        from '@ui/link'

interface ItemProps {
  href?: string
  children?: ReactNode
  icon?: ReactNode
  onClick?: () => void
}

const StyledItem = styled(Link)(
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

export function Item({ href, children, icon, onClick }: ItemProps) {
  const pathname = usePathname()
  return (
    <StyledItem href={href} aria-current={pathname === href ? 'page' : undefined} onClick={onClick}>
      {children}
      {icon && <StyledIcon>{icon}</StyledIcon>}
    </StyledItem>
  )
}
