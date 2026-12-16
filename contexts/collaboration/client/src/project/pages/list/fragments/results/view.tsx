import type { SearchProjectsQuery } from '@serenity/api/serenity/public'
import type { IntlShape }           from 'react-intl'

import React                        from 'react'

import * as styles                  from './styles.css.js'

interface Props {
  intl: IntlShape
  projects: SearchProjectsQuery['search']['projects']['rows']
}
export function Projects({ intl, projects }: Props) {
  return (
    <ul className={styles.list}>
      {projects.map((project) => (
        <li key={project.id} className={styles.card}>
          <header className={styles.header}>
            <h2 className={styles.title}>
              <a className={styles.link} href={`/projects/${encodeURIComponent(project.id)}`}>
                {project.name}
              </a>
            </h2>
            <span className={styles.budget}>
              {intl.formatNumber(project.budget, {
                style: 'currency',
                currency: 'RUB',
                minimumFractionDigits: 0,
              })}
            </span>
          </header>
          {project.description && <p className={styles.description}>{project.description}</p>}
          <footer className={styles.details}>
            <span className={styles.category}>{project.category.name}</span>
            {project.legalEntitiesOnly && (
              <span>
                {intl.formatMessage({
                  id: 'projects.companyOnly',
                  defaultMessage: 'Только для юридических лиц',
                })}
              </span>
            )}
            {project.publicationDate && (
              <time dateTime={project.publicationDate}>
                {intl.formatDate(project.publicationDate, {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric',
                  timeZone: 'UTC',
                })}
              </time>
            )}
            <span>
              {intl.formatMessage(
                {
                  id: 'projects.replies',
                  defaultMessage:
                    '{count, plural, one {# отклик} few {# отклика} many {# откликов} other {# отклика}}',
                },
                { count: project.replyCount }
              )}
            </span>
            <span>
              {intl.formatMessage(
                {
                  id: 'projects.views',
                  defaultMessage:
                    '{count, plural, one {# просмотр} few {# просмотра} many {# просмотров} other {# просмотра}}',
                },
                { count: project.views }
              )}
            </span>
          </footer>
        </li>
      ))}
    </ul>
  )
}
