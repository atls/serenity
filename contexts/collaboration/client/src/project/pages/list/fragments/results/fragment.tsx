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
  children?: ReactNode
}
export function Results({ activeCategory, query, onSearch, children }: Props) {
  const intl = useIntl()
  const data = useResults(query, activeCategory)
  return (
    <SearchResults
      name={intl.formatMessage(messages.orders)}
      count={intl.formatNumber(data.length)}
      query={query}
      placeholder={intl.formatMessage(messages.search)}
      filters={children}
      onSearch={onSearch}
    >
      <Projects key={JSON.stringify([activeCategory, query])} items={data} />
    </SearchResults>
  )
}
