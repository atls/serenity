'use client'

import type { destinations } from '../../../navigation/links.js'

import { SpecialistPage }    from '@collaboration/client/specialist/detail'

import { useNavigation }     from '../../../navigation/hook/hook.js'

export function Detail({ id, links }: { id: string; links: ReturnType<typeof destinations> }) {
  const { loginUrl } = useNavigation(links)
  return <SpecialistPage id={id} loginUrl={loginUrl} />
}
