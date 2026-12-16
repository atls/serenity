import type { ReactNode } from 'react'

import { useIntl }        from 'react-intl'
import React              from 'react'

import * as styles        from './styles.css.js'
import { Specialists }    from './view.js'
import { useContact }     from '../../../../../discussion/widgets/chat/index.js'
import { useResults }     from './api/useResults.js'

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
  return (
    <div className={styles.layout}>
      <Specialists
        intl={intl}
        specialists={data?.search.specialists.rows ?? []}
        loading={loading}
        failed={Boolean(error)}
        searchDefaultValue={query}
        owner={owner}
        onSearch={onSearch}
        onContact={contact}
        onRetry={() => {
          refetch().catch(() => undefined)
        }}
      />
      <aside className={styles.sidebar}>{children}</aside>
    </div>
  )
}
