import type { ReactNode } from 'react'

import { useIntl }        from 'react-intl'
import React              from 'react'

import { SearchResults }  from '@serenity/ui/search'

import { Specialists }    from './view.js'
import { useResults }     from './hook/hook.js'
import messages           from '../../../../locales/messages.js'
interface Props {
  loginUrl?: string
  activeCategory: string
  query: string
  onSearch: (text: string) => void
  children?: ReactNode
}
export function Results({ loginUrl, activeCategory, query, onSearch, children }: Props) {
  const intl = useIntl()
  const data = useResults(query, activeCategory)
  return (
    <SearchResults
      name={intl.formatMessage(messages.specialists)}
      count={intl.formatNumber(data.length)}
      query={query}
      placeholder={intl.formatMessage(messages.search)}
      filters={children}
      onSearch={onSearch}
    >
      <Specialists key={JSON.stringify([activeCategory, query])} loginUrl={loginUrl} items={data} />
    </SearchResults>
  )
}
