import type { NextRouter }             from 'next/router.js'
import type { ReactNode }              from 'react'
import type { theme as serenityTheme } from '@ui/theme'

import styled                          from '@emotion/styled'
import { withRouter }                  from 'next/router.js'
import React                           from 'react'

import { Link }                        from '@ui/link'

interface ItemProps {
  href?: string
  children?: ReactNode
  router: NextRouter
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

export const Item = withRouter(({ router, href, children, icon, onClick, ...props }: ItemProps) => (
  <StyledItem
    {...props}
    href={href}
    aria-current={router.pathname === href ? 'page' : undefined}
    onClick={
      onClick ||
      ((event: React.MouseEvent<HTMLAnchorElement>) => {
        event.preventDefault()

        if (href !== undefined) {
          router.push(href).catch(reportError)
        }
      })
    }
  >
    {children}
    {icon && <StyledIcon>{icon}</StyledIcon>}
  </StyledItem>
))
