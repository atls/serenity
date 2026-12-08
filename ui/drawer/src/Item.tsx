import { withRouter } from 'next/router.js'
import type { ReactNode } from 'react'
import React          from 'react'

import { Link }       from '@ui/link'
import styled         from '@emotion/styled'

interface ItemProps {
  href?: string
  children?: ReactNode
  router: any
  icon?: any
  onClick?: () => void
}

const StyledItem = styled(Link)(({ theme }: any) => ({
  width: '100%',
  position: 'relative',
  boxSizing: 'border-box',
  padding: '20px',
  borderBottom: theme.borders.mercury,
  fontSize: theme.fontSizes.extra,
  color: theme.colors.stormdust,
  '&::first-letter': {
    textTransform: 'uppercase',
  },
} as const))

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

        if (router) {
          router.push(href)
        }
      })
    }
  >
    {children}
    {icon && <StyledIcon>{icon}</StyledIcon>}
  </StyledItem>
))
