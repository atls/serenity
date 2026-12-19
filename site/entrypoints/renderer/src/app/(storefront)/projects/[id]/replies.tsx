'use client'

import type { ComponentProps } from 'react'

import type { destinations }   from '../../../../navigation/links.js'

import { useRouter }           from 'next/navigation.js'

import { ProjectReplies }      from '@collaboration/client/project/replies'

import { useNavigation }       from '../../../../navigation/hook/hook.js'

type Props = Pick<
  ComponentProps<typeof ProjectReplies>,
  'id' | 'incoming' | 'ownerName' | 'status'
> & {
  links: ReturnType<typeof destinations>
}
export function Replies({ links, ...props }: Props) {
  const { loginUrl, registrationUrl } = useNavigation(links)
  const router = useRouter()
  return (
    <ProjectReplies
      {...props}
      loginUrl={loginUrl}
      registrationUrl={registrationUrl}
      onUpdate={() => {
        router.refresh()
      }}
    />
  )
}
