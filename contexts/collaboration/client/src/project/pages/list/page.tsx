import type { SearchProjectsQuery }   from '@serenity/api/serenity/public'
import type { FilterCategoriesQuery } from '@serenity/api/serenity/public'

import React                          from 'react'

import { Results }                    from '@collaboration/client/search'
import { intl }                       from '@collaboration/client/intl'

import { Projects }                   from './fragments/results/fragment.js'
import messages                       from './locales/messages.js'

interface Props {
  items: SearchProjectsQuery['search']['projects']['rows']
  groups: FilterCategoriesQuery['categoryGroups']['rows']
  failed: boolean
}

export function ProjectsPage({ items, groups, failed }: Props) {
  return (
    <Results
      name={intl.formatMessage(messages.heading)}
      placeholder={intl.formatMessage(messages.search)}
      filterTitle={intl.formatMessage(messages.filterTitle)}
      check
      groups={groups}
      failed={failed}
      empty={!items.length}
    >
      <Projects items={items} />
    </Results>
  )
}
