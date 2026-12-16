import type { ReactNode } from 'react'

import React              from 'react'

import * as styles        from './results.css.js'
import { Button }         from '../button/index.js'
import { Search }         from './view.js'

interface Props {
  title: string
  count: string
  placeholder: string
  query: string
  onSearch: (value: string) => void
  onRetry: () => void
  loading: boolean
  failed: boolean
  empty: boolean
  labels: { loading: string; failed: string; retry: string; empty: string; clear: string }
  filters?: ReactNode
  children: ReactNode
}

export function SearchResults({
  title,
  count,
  placeholder,
  query,
  onSearch,
  onRetry,
  loading,
  failed,
  empty,
  labels,
  filters,
  children,
}: Props) {
  return (
    <div className={styles.layout}>
      <div className={styles.results}>
        <h1 className={styles.heading}>
          {title}
          {!loading && !failed && <span>{count}</span>}
        </h1>
        <Search defaultValue={query} placeholder={placeholder} onSearch={onSearch} />
      </div>
      {filters && <aside className={styles.sidebar}>{filters}</aside>}
      <section className={styles.content} aria-label={title} aria-busy={loading}>
        {loading && <p role='status'>{labels.loading}</p>}
        {!loading && failed && (
          <div className={styles.status} role='alert'>
            <p>{labels.failed}</p>
            <Button type='button' onClick={onRetry}>
              {labels.retry}
            </Button>
          </div>
        )}
        {!loading && !failed && empty && (
          <div className={styles.status}>
            <p role='status'>{labels.empty}</p>
            {query && (
              <Button
                type='button'
                selected
                onClick={() => {
                  onSearch('')
                }}
              >
                {labels.clear}
              </Button>
            )}
          </div>
        )}
        {!loading && !failed && !empty && children}
      </section>
    </div>
  )
}
