import type { SearchSpecialistsQuery } from '@serenity/api/serenity/public'
import type { FilterCategoriesQuery }  from '@serenity/api/serenity/public'

import React                           from 'react'

import { Results }                     from './fragments/results/fragment.js'
import { Specialists }                 from './fragments/results/view.js'

interface Props {
  items: SearchSpecialistsQuery['search']['specialists']['rows']
  groups: FilterCategoriesQuery['categoryGroups']['rows']
  failed: boolean
  loginUrl: (path: string) => string
}

export function SpecialistsPage({ items, groups, failed, loginUrl }: Props) {
  return (
    <Results groups={groups} failed={failed} empty={!items.length}>
      <Specialists items={items} loginUrl={loginUrl} />
    </Results>
  )
}
