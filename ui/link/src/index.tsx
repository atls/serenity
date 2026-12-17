import type { LinkProps }         from 'next/link.js'
import type { ComponentType }     from 'react'
import type { PropsWithChildren } from 'react'

import LinkModule                 from 'next/link.js'

export * from './Link.js'
export * from './NavLink.js'
type RouteLink = ComponentType<PropsWithChildren<LinkProps>>
function resolveLink(entry: RouteLink | { default: RouteLink }) {
  return 'default' in entry ? entry.default : entry
}
export const NextLink = resolveLink(LinkModule)
export * from './SidebarLink.js'
