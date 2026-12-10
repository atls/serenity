import type { Theme }                  from '@emotion/react'
import type { ReactNode }              from 'react'
import type { theme as serenityTheme } from '@ui/theme'

import styled                          from '@emotion/styled'
import { ifProp }                      from 'styled-tools'

interface SidebarProps {
  children?: ReactNode
  href?: string
  active?: boolean
}

export const SidebarLink = styled.a<SidebarProps>(
  ({ theme }) =>
    ({
      display: 'flex',
      alignItems: 'center',
      minHeight: 56,
      width: '100%',
      padding: '5px 24px',
      boxSizing: 'border-box',
      fontFamily: (theme as typeof serenityTheme).fonts.primary,
      fontWeight: (theme as typeof serenityTheme).fontWeights.medium,
      fontSize: (theme as typeof serenityTheme).fontSizes.regular,
      lineHeight: (theme as typeof serenityTheme).lineHeights.extra,
      textDecoration: 'none',
      outline: 0,
      color: (theme as typeof serenityTheme).colors.stormdust,
      '&:hover': {
        color: (theme as typeof serenityTheme).colors.black,
      },
    }) as const,
  ifProp('active', ({ theme }: { theme: Theme }) => ({
    color: (theme as typeof serenityTheme).colors.black,
    cursor: 'auto',
  }))
)
