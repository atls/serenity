'use client'

import type { ComponentProps } from 'react'

import { usePathname }         from 'next/navigation.js'
import Next                    from 'next/link.js'
import React                   from 'react'

import { Link }                from './Link.js'
import { NavLink }             from './NavLink.js'
import { SidebarLink }         from './SidebarLink.js'

function resolveLink(entry: React.ElementType | { default: React.ElementType }): React.ElementType {
  return typeof entry === 'object' && 'default' in entry ? entry.default : entry
}
const RouterLink = resolveLink(Next)

type NextLinkProps = Omit<ComponentProps<typeof Link>, 'component' | 'href' | 'onClick'> & {
  href: string
}

export function NextLink(props: NextLinkProps) {
  return <Link {...props} component={RouterLink} prefetch={false} />
}

export function NextNavLink({ href, ...props }: NextLinkProps) {
  const active = usePathname() === href
  return (
    <NavLink
      {...props}
      href={href}
      component={RouterLink}
      aria-current={active ? 'page' : undefined}
    />
  )
}

export function NextSidebarLink({ href, ...props }: Omit<ComponentProps<'a'>, 'onClick'>) {
  const active = usePathname() === href
  return (
    <SidebarLink
      {...props}
      href={href}
      as={href ? RouterLink : 'a'}
      active={active}
      aria-current={active ? 'page' : undefined}
    />
  )
}
