import type { NextRouter }     from 'next/router.js'
import type { ComponentProps } from 'react'

import { withRouter }          from 'next/router.js'
import React                   from 'react'

import { Link }                from './Link.js'
import { NavLink }             from './NavLink.js'
import { SidebarLink }         from './SidebarLink.js'

type NextLinkProps = Omit<ComponentProps<typeof Link>, 'href' | 'onClick'> & {
  href: string
  router: NextRouter
}

type NextSidebarLinkProps = Omit<ComponentProps<'a'>, 'onClick'> & {
  router: NextRouter
}

export const NextLink = withRouter(({ router, href, children, ...props }: NextLinkProps) => (
  <Link
    {...props}
    href={href}
    onClick={(event: React.MouseEvent<HTMLAnchorElement>) => {
      event.preventDefault()

      router.push(href).catch(reportError)
    }}
  >
    {children}
  </Link>
))

export const NextNavLink = withRouter(({ router, href, children, ...props }: NextLinkProps) => (
  <NavLink
    {...props}
    href={href}
    active={router.pathname === href}
    onClick={(event: React.MouseEvent<HTMLAnchorElement>) => {
      event.preventDefault()

      router.push(href).catch(reportError)
    }}
  >
    {children}
  </NavLink>
))

export const NextSidebarLink = withRouter(({
  router,
  href,
  children,
  ...props
}: NextSidebarLinkProps) => (
  <SidebarLink
    {...props}
    href={href}
    active={router.asPath === href}
    onClick={(event: React.MouseEvent<HTMLAnchorElement>) => {
      event.preventDefault()

      if (href) {
        router.push(href).catch(reportError)
      }
    }}
  >
    {children}
  </SidebarLink>
))
