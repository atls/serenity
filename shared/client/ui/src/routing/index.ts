import type { LinkProps }         from 'next/link.js'
import type { ComponentType }     from 'react'
import type { PropsWithChildren } from 'react'

import NextLink                   from 'next/link.js'

type Route = ComponentType<PropsWithChildren<LinkProps>>

// Next exports a CommonJS namespace under NodeNext and the component under webpack.
function route(entry: Route | { default: Route }) {
  return 'default' in entry ? entry.default : entry
}

export const Link = route(NextLink)
