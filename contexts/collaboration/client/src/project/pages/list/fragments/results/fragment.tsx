import type { ReactNode } from 'react'

import { useIntl }        from 'react-intl'
import React              from 'react'

import { SearchResults }  from '@serenity/ui/search'

import { Projects }       from './view.js'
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
  const rows = data?.search.projects.rows ?? []
  return (
    <SearchResults
      title={intl.formatMessage(messages.orders)}
      count={intl.formatNumber(rows.length)}
      placeholder={intl.formatMessage(messages.search)}
      query={query}
      failed={Boolean(error)}
      loading={loading}
      empty={!rows.length}
      filters={children}
      labels={{
        loading: intl.formatMessage({ id: 'projects.loading', defaultMessage: 'Ищем заказы…' }),
        failed: intl.formatMessage({
          id: 'projects.failed',
          defaultMessage: 'Не удалось загрузить заказы',
        }),
        retry: intl.formatMessage({ id: 'projects.retry', defaultMessage: 'Повторить' }),
        empty: intl.formatMessage({
          id: 'projects.empty',
          defaultMessage: 'Заказы не найдены. Измените запрос или выберите другую категорию.',
        }),
        clear: intl.formatMessage({ id: 'projects.clear', defaultMessage: 'Очистить запрос' }),
      }}
      onSearch={onSearch}
      onRetry={() => {
        refetch().catch(() => undefined)
      }}
    >
      <Projects intl={intl} projects={rows} />
    </SearchResults>
  )
}
