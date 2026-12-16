import type { IntlShape } from 'react-intl'

import type { replies }   from '../../model/replies.js'

import React              from 'react'

import { secondaryLink }  from '@serenity/ui/button'

import * as styles        from './styles.css.js'
import { Pagination }     from '../../../../widgets/pagination/index.js'
import { link }           from '../../model/replies.js'

const labels = {
  new: 'Отклик отправлен',
  candidate: 'Заказчик рассматривает ваш отклик',
  chosen: 'Заказчик выбрал вас',
  denied: 'Предложение отклонено',
  rejected: 'Вы отказались от заказа',
  performed: 'В работе',
  completed: 'Выполнено',
  closed: 'Заказ закрыт · Другой исполнитель',
  unknown: 'Открыть заказ',
  all: 'Все',
  active: 'В работе',
  finished: 'Завершённые',
}
const tabs = ['all', 'active', 'completed'] as const

export function Results({
  data,
  site,
  retry,
  intl,
}: {
  data: ReturnType<typeof replies>
  site: string
  retry: string
  intl: IntlShape
}) {
  const text = intl.formatMessage
  if (!data)
    return (
      <section className={styles.card} role='alert'>
        <h1 className={styles.heading}>
          {text({
            id: 'cabinet.replies.unavailable',
            defaultMessage: 'Не удалось загрузить отклики',
          })}
        </h1>
        <a className={secondaryLink} href={retry}>
          {text({ id: 'cabinet.replies.retry', defaultMessage: 'Повторить' })}
        </a>
      </section>
    )
  const { page, pages, rows, status, total, start, end } = data
  return (
    <>
      <h1 className={styles.heading}>
        {text({ id: 'cabinet.replies.title', defaultMessage: 'Мои отклики' })}
      </h1>
      <nav
        className={styles.tabs}
        aria-label={text({ id: 'cabinet.replies.filters', defaultMessage: 'Статус отклика' })}
      >
        {tabs.map((tab) => (
          <a key={tab} href={link(tab)} aria-current={status === tab ? 'page' : undefined}>
            {text({
              id: `cabinet.replies.filter.${tab}`,
              defaultMessage: tab === 'completed' ? labels.finished : labels[tab],
            })}
          </a>
        ))}
      </nav>
      <section className={styles.card}>
        {total === 0 ? (
          <div className={styles.empty}>
            <h2>
              {status === 'all'
                ? text({ id: 'cabinet.replies.none', defaultMessage: 'У вас пока нет откликов' })
                : text({
                    id: 'cabinet.replies.empty',
                    defaultMessage: 'В этом разделе пока нет откликов',
                  })}
            </h2>
            <a
              className={secondaryLink}
              href={status === 'all' ? new URL('/projects', site).href : link('all')}
            >
              {status === 'all'
                ? text({ id: 'cabinet.replies.find', defaultMessage: 'Найти заказ' })
                : text({ id: 'cabinet.replies.showAll', defaultMessage: 'Все отклики' })}
            </a>
          </div>
        ) : (
          <>
            <ul className={styles.items}>
              {rows.map(({ project, id, state, count, latest }) => {
                const url = new URL(`/projects/${encodeURIComponent(project.id)}`, site)
                url.hash = `reply-${id}`
                return (
                  <li key={id}>
                    <a href={url.href} className={styles.offer}>
                      <strong>{project.name}</strong>
                      <span className={styles.price}>
                        {text(
                          {
                            id: 'cabinet.replies.budget',
                            defaultMessage: '{budget, number} ATLS Coin',
                          },
                          { budget: project.budget }
                        )}
                      </span>
                      <span className={styles.status}>
                        {text({
                          id: `cabinet.replies.status.${state}`,
                          defaultMessage: labels[state],
                        })}
                        {count > 0 &&
                          text(
                            {
                              id: 'cabinet.replies.count',
                              defaultMessage:
                                ' · {count, plural, one {# сообщение} few {# сообщения} many {# сообщений} other {# сообщения}}',
                            },
                            { count }
                          )}
                      </span>
                      {(latest || project.description) && (
                        <span className={styles.preview}>{latest || project.description}</span>
                      )}
                      <span className={styles.action}>
                        {state === 'chosen'
                          ? text({
                              id: 'cabinet.replies.respond',
                              defaultMessage: 'Ответить на предложение',
                            })
                          : text({
                              id: 'cabinet.replies.open',
                              defaultMessage: 'Открыть переписку',
                            })}
                      </span>
                    </a>
                  </li>
                )
              })}
            </ul>
            <Pagination
              page={page}
              pages={pages}
              label={text({ id: 'cabinet.replies.pages', defaultMessage: 'Страницы откликов' })}
              href={(value) => link(status, value)}
              range={text(
                { id: 'cabinet.replies.range', defaultMessage: '{start}–{end} из {total}' },
                { start, end, total }
              )}
              pageLabel={(number) =>
                text(
                  { id: 'cabinet.replies.page', defaultMessage: 'Страница {number}' },
                  { number }
                )
              }
            />
          </>
        )}
      </section>
    </>
  )
}
