'use client'

import type { destinations } from '../../navigation/links.js'

import { SpecialistsPage }   from '@collaboration/client/specialist/list'

import { accessUrl }         from '../../navigation/links.js'

export function List({ links }: { links: ReturnType<typeof destinations> }) {
  return <SpecialistsPage loginUrl={(path) => accessUrl(links, 'login', path)} />
}
