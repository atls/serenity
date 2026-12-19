import type { SearchProjectsQuery }   from '@serenity/api/serenity/public'
import type { FilterCategoriesQuery } from '@serenity/api/serenity/public'

import React                          from 'react'

import { Results }                    from './fragments/results/fragment.js'
import { Projects }                   from './fragments/results/view.js'

interface Props {
  items: SearchProjectsQuery['search']['projects']['rows']
  groups: FilterCategoriesQuery['categoryGroups']['rows']
  failed: boolean
}

export function ProjectsPage({ items, groups, failed }: Props) {
  return (
    <Results groups={groups} failed={failed} empty={!items.length}>
      <Projects items={items} />
    </Results>
  )
}
