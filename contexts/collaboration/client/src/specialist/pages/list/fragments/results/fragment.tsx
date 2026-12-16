import type { ReactNode } from 'react'

import { useIntl }        from 'react-intl'
import React              from 'react'

import { SearchResults }  from '@serenity/ui/search'

import { Specialists }    from './view.js'
import { useContact }     from '../../../../../discussion/widgets/chat/index.js'
import { useResults }     from './api/useResults.js'
import messages           from '../../locales/results.js'

interface Props {
  activeCategory: string
  query: string
  onSearch: (text: string) => void
  children?: ReactNode
}
export function Results({ activeCategory, query, onSearch, children }: Props) {
  const intl = useIntl()
  const { data, loading, error, refetch } = useResults(query, activeCategory)
  const { owner, contact } = useContact()
  const rows = data?.search.specialists.rows ?? []
  return (
    <SearchResults
      title={intl.formatMessage(messages.specialists)}
      count={intl.formatNumber(rows.length)}
      placeholder={intl.formatMessage(messages.search)}
      query={query}
      failed={Boolean(error)}
      loading={loading}
      empty={!rows.length}
      filters={children}
      labels={{
        loading: intl.formatMessage(messages.loading),
        failed: intl.formatMessage(messages.failed),
        retry: intl.formatMessage(messages.retry),
        empty: intl.formatMessage({
          id: 'specialists.noMatches',
          defaultMessage:
            'Специалисты не найдены. Измените запрос или выберите другую специализацию.',
        }),
        clear: intl.formatMessage({ id: 'specialists.clear', defaultMessage: 'Очистить запрос' }),
      }}
      onSearch={onSearch}
      onRetry={() => {
        refetch().catch(() => undefined)
      }}
    >
      <Specialists intl={intl} specialists={rows} owner={owner} onContact={contact} />
    </SearchResults>
  )
}
