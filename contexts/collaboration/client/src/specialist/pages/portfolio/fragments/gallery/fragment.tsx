'use client'

import type { Work } from '../../model/work.js'

import { useIntl }   from 'react-intl'
import React         from 'react'

import { Button }    from '@serenity/ui/button'

import * as styles   from './styles.css.js'
import { messages }  from '../../locales/messages.js'

export function Gallery({ works }: { works: Array<Work> | null }) {
  const intl = useIntl()
  if (!works)
    return (
      <section className={styles.empty} role='alert'>
        <h1>{intl.formatMessage(messages.unavailable)}</h1>
        <Button
          type='button'
          onClick={() => {
            window.location.reload()
          }}
        >
          {intl.formatMessage(messages.retry)}
        </Button>
      </section>
    )
  return (
    <div className={styles.layout}>
      <h1 className={styles.heading}>
        {intl.formatMessage(messages.title)}
        <span>{intl.formatNumber(works.length)}</span>
      </h1>
      <aside className={styles.side}>
        <h2>{intl.formatMessage(messages.menu)}</h2>
        <nav aria-label={intl.formatMessage(messages.menu)}>
          <a href='/portfolio' aria-current='page'>
            {intl.formatMessage(messages.portfolio)}
          </a>
          <a href='/settings'>{intl.formatMessage(messages.settings)}</a>
        </nav>
        <form action='/portfolio/new'>
          <Button fullWidth type='submit'>
            {intl.formatMessage(messages.add)}
          </Button>
        </form>
      </aside>
      {works.length ? (
        <ul className={styles.gallery}>
          {works.map((work) => (
            <li key={work.id}>
              <a
                href={`/portfolio/${encodeURIComponent(work.id)}/edit`}
                aria-label={intl.formatMessage(messages.change, { name: work.name })}
              >
                {work.images[0] ? (
                  <picture>
                    <img src={work.images[0].url} width={268} height={268} alt='' />
                  </picture>
                ) : (
                  <span className={styles.missing}>{intl.formatMessage(messages.noImage)}</span>
                )}
                <span className={styles.caption}>{work.name}</span>
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <section className={styles.empty}>
          <h2>{intl.formatMessage(messages.empty)}</h2>
          <p>{intl.formatMessage(messages.hint)}</p>
        </section>
      )}
    </div>
  )
}

export function Loading() {
  const intl = useIntl()
  return <p role='status'>{intl.formatMessage(messages.loading)}</p>
}
