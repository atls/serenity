import type { SearchSpecialistsQuery } from '@serenity/api/serenity/public'
import type { FilterCategoriesQuery }  from '@serenity/api/serenity/public'

import React                           from 'react'

import { Results }                     from '@collaboration/client/search'
import { intl }                        from '@collaboration/client/intl'

import { Specialists }                 from './fragments/results/fragment.js'
import messages                        from './locales/messages.js'

interface Props {
  items: SearchSpecialistsQuery['search']['specialists']['rows']
  groups: FilterCategoriesQuery['categoryGroups']['rows']
  failed: boolean
  loginUrl: (path: string) => string
}

export function SpecialistsPage({ items, groups, failed, loginUrl }: Props) {
  return (
    <Results
      name={intl.formatMessage(messages.heading)}
      placeholder={intl.formatMessage(messages.search)}
      filterTitle={intl.formatMessage(messages.filterTitle)}
      groups={groups}
      failed={failed}
      empty={!items.length}
    >
      <Specialists items={items} loginUrl={loginUrl} />
    </Results>
  )
}
