import type { IntlShape } from 'react-intl'

import type { orders }    from '../../model/orders.js'

import React              from 'react'

import * as styles        from './styles.css.js'
import { messages }       from '../../locales/messages.js'
import { link }           from '../../model/orders.js'

type Data = NonNullable<ReturnType<typeof orders>>
const labels = {
  draft: messages.draft,
  published: messages.published,
  performed: messages.performed,
  selected: messages.selected,
  completed: messages.finished,
}
const tabs = ['all', 'active', 'completed'] as const
const known = (value: string): value is keyof typeof labels => Object.hasOwn(labels, value)

export function Results({
  data,
  site,
  retry,
  intl,
}: {
  data: Data | null
  site: string
  retry: string
  intl: IntlShape
}) {
  const text = intl.formatMessage
  if (!data)
    return (
      <section className={styles.card} role='alert'>
        <h1 className={styles.heading}>{text(messages.unavailable)}</h1>
        <a href={retry}>{text(messages.retry)}</a>
      </section>
    )
  const { total, page, rows, status, start, end, pages } = data
  return (
    <>
      <h1 className={styles.heading}>{text(messages.title)}</h1>
      <nav className={styles.tabs} aria-label={text(messages.filters)}>
        {tabs.map((tab) => (
          <a key={tab} href={link(tab)} aria-current={tab === status ? 'page' : undefined}>
            {text(messages[tab])}
          </a>
        ))}
      </nav>
      <section className={styles.card}>
        {total === 0 && (
          <div className={styles.empty}>
            <h2>{text(status === 'all' ? messages.empty : messages.emptyFilter)}</h2>
            {status === 'all' && <p>{text(messages.invitation)}</p>}
            <a className={styles.create} href='/projects/new'>
              {text(messages.create)}
            </a>
          </div>
        )}
        {total > 0 && (
          <>
            <ul className={styles.items}>
              {rows.map((row) => {
                const draft = row.status === 'draft'
                const id = encodeURIComponent(row.id)
                const destination = draft
                  ? `/projects/${id}/edit`
                  : new URL(`/projects/${id}`, site).href
                const label = known(row.status) ? text(labels[row.status]) : text(messages.open)
                return (
                  <li key={row.id}>
                    <a href={destination} className={styles.order}>
                      <strong>{row.name}</strong>
                      <span className={styles.budget}>
                        {text(messages.budget, { budget: row.budget })}
                      </span>
                      <span className={styles.status}>
                        {row.status === 'published' && row.replies.length > 0
                          ? text(messages.replies, { count: row.replies.length })
                          : label}
                        {draft && ` · ${text(messages.edit)}`}
                      </span>
                      {row.description && (
                        <span className={styles.description}>{row.description}</span>
                      )}
                    </a>
                  </li>
                )
              })}
            </ul>
            <footer className={styles.footer}>
              <span>{text(messages.range, { start, end, total })}</span>
              {pages.length > 1 && (
                <nav aria-label={text(messages.pages)}>
                  {pages.map((value, i) =>
                    value === null ? (
                      <span key={`gap-${pages[i - 1]}`} aria-hidden>
                        …
                      </span>
                    ) : (
                      <a
                        key={value}
                        href={link(status, value)}
                        aria-current={value === page ? 'page' : undefined}
                        aria-label={text(messages.page, { number: value })}
                      >
                        {intl.formatNumber(value)}
                      </a>
                    ))}
                </nav>
              )}
            </footer>
          </>
        )}
      </section>
    </>
  )
}
