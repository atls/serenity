import type { ReactNode } from 'react'

import { useIntl }        from 'react-intl'
import React              from 'react'

import { SearchResults }  from '@serenity/ui/search'

import { Specialists }    from './view.js'
import { useResults }     from './hook/hook.js'
import messages           from '../../../../locales/messages.js'
interface Props {
  loginUrl?: (path: string) => string
  activeCategory: string
  query: string
  onSearch: (text: string) => void
  onReset: () => void
  children?: ReactNode
}
export function Results({ loginUrl, activeCategory, query, onSearch, onReset, children }: Props) {
  const intl = useIntl()
  const { items, loading, error, retry } = useResults(query, activeCategory)
  return (
    <SearchResults
      name={intl.formatMessage(messages.specialists)}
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
      <Specialists loginUrl={loginUrl} items={items} />
    </SearchResults>
  )
}
