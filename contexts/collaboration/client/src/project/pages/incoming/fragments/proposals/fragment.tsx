import type { IntlShape } from 'react-intl'

import type { incoming }  from '../../model/incoming.js'

import React              from 'react'

import { secondaryLink }  from '@serenity/ui/button'

import * as styles        from './styles.css.js'
import { Avatar }         from '../../../../../specialist/entities/profile/index.js'

const states = {
  new: { id: 'cabinet.incoming.new', defaultMessage: 'Новый отклик' },
  candidate: { id: 'cabinet.incoming.candidate', defaultMessage: 'В списке кандидатов' },
  denied: { id: 'cabinet.incoming.denied', defaultMessage: 'Предложение отклонено' },
  chosen: { id: 'cabinet.incoming.chosen', defaultMessage: 'Ожидает ответа исполнителя' },
  rejected: { id: 'cabinet.incoming.rejected', defaultMessage: 'Исполнитель отказался' },
  performed: { id: 'cabinet.incoming.performed', defaultMessage: 'В работе' },
  completed: { id: 'cabinet.incoming.completed', defaultMessage: 'Заказ выполнен' },
}
const known = (value: string): value is keyof typeof states => Object.hasOwn(states, value)
export function Proposals({
  project,
  site,
  retry,
  intl,
}: {
  project: ReturnType<typeof incoming>
  site: string
  retry: string
  intl: IntlShape
}) {
  const text = intl.formatMessage
  if (!project)
    return (
      <section className={styles.card} role='alert'>
        <h1 className={styles.heading}>
          {text({
            id: 'cabinet.incoming.failed',
            defaultMessage: 'Не удалось получить предложения',
          })}
        </h1>
        <a className={secondaryLink} href={retry}>
          {text({ id: 'cabinet.incoming.retry', defaultMessage: 'Повторить' })}
        </a>
      </section>
    )
  const { replies } = project
  return (
    <>
      <a className={styles.back} href='/projects'>
        {text({ id: 'cabinet.incoming.back', defaultMessage: 'Мои проекты' })}
      </a>
      <h1 className={styles.heading}>{project.name}</h1>
      {replies.length === 0 ? (
        <section className={styles.card}>
          <h2 className={styles.empty}>
            {text({ id: 'cabinet.incoming.empty', defaultMessage: 'Откликов пока нет' })}
          </h2>
          {project.status === 'published' && (
            <p>
              {text({
                id: 'cabinet.incoming.wait',
                defaultMessage:
                  'Проект опубликован. Когда специалисты ответят, их предложения появятся здесь.',
              })}
            </p>
          )}
          <a href={retry}>
            {text({ id: 'cabinet.incoming.refresh', defaultMessage: 'Обновить список' })}
          </a>
        </section>
      ) : (
        <>
          <p className={styles.summary}>
            {text(
              {
                id: 'cabinet.incoming.total',
                defaultMessage:
                  '{count, plural, one {# отклик} few {# отклика} many {# откликов} other {# отклика}}',
              },
              { count: replies.length }
            )}
          </p>
          <ul className={styles.items}>
            {replies.map(({ id, status, proposal, author }) => {
              const name =
                author.name ||
                text({ id: 'cabinet.incoming.specialist', defaultMessage: 'Специалист' })
              const profile = new URL(`/specialists/${encodeURIComponent(author.id)}`, site)
              const label = known(status)
                ? states[status]
                : { id: 'cabinet.incoming.unknown', defaultMessage: 'Отклик получен' }
              return (
                <li key={id} className={styles.card}>
                  <div className={styles.identity}>
                    <a className={styles.link} href={profile.href}>
                      <Avatar name={name} url={author.photo ?? undefined} />
                      <strong>{name}</strong>
                    </a>
                    <span className={styles.status}>{text(label)}</span>
                  </div>
                  {proposal && <p className={styles.proposal}>{proposal}</p>}
                  {author.works > 0 ? (
                    <a className={styles.work} href={new URL('#portfolio', profile).href}>
                      {text(
                        {
                          id: 'cabinet.incoming.portfolio',
                          defaultMessage:
                            'Портфолио · {count, plural, one {# работа} few {# работы} many {# работ} other {# работы}}',
                        },
                        { count: author.works }
                      )}
                    </a>
                  ) : (
                    <span className={styles.status}>
                      {text({
                        id: 'cabinet.incoming.noWork',
                        defaultMessage: 'Пока нет примеров работ',
                      })}
                    </span>
                  )}
                </li>
              )
            })}
          </ul>
        </>
      )}
      <a
        className={styles.open}
        href={new URL(`/projects/${encodeURIComponent(project.id)}`, site).href}
      >
        {text({ id: 'cabinet.incoming.project', defaultMessage: 'Открыть заказ на сайте' })}
      </a>
    </>
  )
}
