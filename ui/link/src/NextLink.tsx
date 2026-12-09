import type { ReactNode } from 'react'

import { withRouter }     from 'next/router.js'
import React              from 'react'

import { Link }           from './Link.js'
import { NavLink }        from './NavLink.js'
import { SidebarLink }    from './SidebarLink.js'

const BaseLink: any = Link
const BaseNavLink: any = NavLink
const BaseSidebarLink: any = SidebarLink

interface NextLinkProps {
  fontWeight?: Array<number> | Array<string> | number | string
  lineHeight?: Array<number> | Array<string> | number | string
  fontSize?: Array<number> | Array<string> | number | string
  color?: string
  href: string
  children?: ReactNode
  router: any
}

interface NextSidebarLinkProps {
  href?: string
  children?: ReactNode
  router: any
}

export const NextLink = withRouter(({ router, href, children, ...props }: NextLinkProps) => (
  <BaseLink
    {...props}
    href={href}
    onClick={(event: React.MouseEvent<HTMLAnchorElement>) => {
      event.preventDefault()

      if (router) {
        router.push(href)
      }
    }}
  >
    {children}
  </BaseLink>
))

export const NextNavLink = withRouter(({ router, href, children, ...props }: NextLinkProps) => (
  <BaseNavLink
    {...props}
    href={href}
    active={router && router.pathname === href}
    onClick={(event: React.MouseEvent<HTMLAnchorElement>) => {
      event.preventDefault()

      if (router) {
        router.push(href)
      }
    }}
  >
    {children}
  </BaseNavLink>
))

export const NextSidebarLink = withRouter(({
  router,
  href,
  children,
  ...props
}: NextSidebarLinkProps) => (
  <BaseSidebarLink
    {...props}
    href={href}
    active={router && router.asPath === href}
    onClick={(event: React.MouseEvent<HTMLAnchorElement>) => {
      event.preventDefault()

      if (router && href) {
        router.push(href)
      }
    }}
  >
    {children}
  </BaseSidebarLink>
))
