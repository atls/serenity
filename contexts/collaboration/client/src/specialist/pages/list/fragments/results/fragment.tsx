'use client'

import type { FilterCategoriesQuery } from '@serenity/api/serenity/public'
import type { ReactElement }          from 'react'

import { useIntl }                    from 'react-intl'
import React                          from 'react'

import { SearchResults }              from '@serenity/ui/search'

import { Filters }                    from '../filters/fragment.js'
import { useFilters }                 from '../../../../../hook/hook.js'
import messages                       from '../../../../locales/messages.js'

interface Props {
  failed: boolean
  empty: boolean
  groups: FilterCategoriesQuery['categoryGroups']['rows']
  children: ReactElement
}

export function Results({ groups, failed, empty, children }: Props) {
  const intl = useIntl()
  const { query, category, select, search, reset, retry, loading } = useFilters()
  return (
    <SearchResults
      name={intl.formatMessage(messages.specialists)}
      loading={loading}
      failed={failed}
      empty={empty}
      query={query}
      placeholder={intl.formatMessage(messages.search)}
      filters={<Filters groups={groups} active={category} onSelect={select} />}
      onRetry={retry}
      onReset={query || category ? reset : undefined}
      onSearch={search}
    >
      {children}
    </SearchResults>
  )
}
