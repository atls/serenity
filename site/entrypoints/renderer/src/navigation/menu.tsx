'use client'

import type { MeQuery }      from '@serenity/api/serenity/public'

import type { destinations } from './links.js'

import Navigation            from '@site/navigation-fragment'

import { useNavigation }     from './hook/hook.js'

interface Props {
  links: ReturnType<typeof destinations>
  brand: string
  logo?: string
  me: MeQuery['me']
}

export function Menu({ links, ...props }: Props) {
  const menu = useNavigation(links)
  return <Navigation {...menu} {...props} />
}
