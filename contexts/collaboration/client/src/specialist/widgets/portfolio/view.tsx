import type { SearchSpecialistsQuery } from '@serenity/api/serenity/public'

import React                           from 'react'

import { Gallery }                     from '@serenity/ui/gallery'

type Portfolio = SearchSpecialistsQuery['search']['specialists']['rows'][number]['portfolio']
export function Works({ works }: { works: Portfolio }) {
  const photos = works.flatMap((work) =>
    work.images.map((image) => ({ ...image, name: work.name })))
  return <Gallery photos={photos} />
}
