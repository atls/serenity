'use client'

import type { ComponentProps } from 'react'
import type { destinations }   from '@site/renderer-entrypoint/navigation'

import { Contact }             from '@collaboration/client/specialist/contact'
import { useNavigation }       from '@site/renderer-entrypoint/navigation/hook'

type Props = Pick<ComponentProps<typeof Contact>, 'id' | 'name' | 'photo'> & {
  links: ReturnType<typeof destinations>
}
export function Message({ links, ...props }: Props) {
  const { loginUrl } = useNavigation(links)
  return <Contact {...props} href={loginUrl} />
}
