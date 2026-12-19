'use client'

import type { destinations } from '../../../navigation/links.js'

import { ProjectPage }       from '@collaboration/client/project/detail'

import { useNavigation }     from '../../../navigation/hook/hook.js'

export function Detail({ id, links }: { id: string; links: ReturnType<typeof destinations> }) {
  const { loginUrl, registrationUrl } = useNavigation(links)
  return (
    <ProjectPage
      id={id}
      hitsOrigin={links.hits}
      loginUrl={loginUrl}
      registrationUrl={registrationUrl}
    />
  )
}
