import type { ReactNode } from 'react'

import { useIntl }        from 'react-intl'
import React              from 'react'

import { SearchResults }  from '@serenity/ui/search'

import { Projects }       from './view.js'
import { useResults }     from './hook/hook.js'
import messages           from '../../locales/results.js'
interface Props {
  activeCategory: string
  query: string
  onSearch: (text: string) => void
  onReset: () => void
  children?: ReactNode
}
export function Results({ activeCategory, query, onSearch, onReset, children }: Props) {
  const intl = useIntl()
  const { items, loading, error, retry } = useResults(query, activeCategory)
  return (
    <SearchResults
      name={intl.formatMessage(messages.orders)}
      loading={loading}
      failed={Boolean(error)}
      empty={items.length === 0}
      query={query}
      placeholder={intl.formatMessage(messages.search)}
      filters={children}
      onRetry={retry}
      onReset={query || activeCategory ? onReset : undefined}
      onSearch={onSearch}
    >
      <Projects items={items} />
    </SearchResults>
  )
}
