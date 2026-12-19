'use client'

import type { MeQuery }      from '@serenity/api/serenity/public'
import type { destinations } from '@site/renderer-entrypoint/navigation'

import { useNavigation }     from '@site/renderer-entrypoint/navigation/hook'
import Navigation            from '@site/navigation-fragment'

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
