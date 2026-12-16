import type { SpecialistsQuery } from '@serenity/api/serenity/public'

import { useIntl }               from 'react-intl'
import React                     from 'react'

import { Button }                from '@serenity/ui/button'

import * as styles               from './styles.css.js'
import { Avatar }                from '../../../../entities/profile/index.js'
import { Portfolio }             from './portfolio.js'
import messages                  from './messages.js'

const chat = new URL('./assets/chat.svg', import.meta.url)

export function SpecialistsDetail({
  specialist,
  name,
  onContact,
}: {
  specialist: SpecialistsQuery['specialists']['rows'][number]
  name: string
  onContact?: () => void
}) {
  const intl = useIntl()
  const { interaction, completedProjects, profile, description, portfolio, specialisation } =
    specialist
  const services = specialisation?.main?.map((service) => service.name).join(', ')
  const additional = specialisation?.additional
  const photo = profile.photo?.url
  return (
    <article className={styles.profile}>
      <header className={styles.hero}>
        <div className={styles.intro}>
          <div>
            <h1>{name}</h1>
            {services && <p>{services}</p>}
          </div>
          <Avatar url={photo} name={name} large />
        </div>
      </header>
      <div className={styles.content}>
        <div className={styles.actions}>
          <dl className={styles.metrics}>
            <div>
              <dt>{intl.formatMessage(messages.completedProjects)}</dt>
              <dd>{intl.formatNumber(completedProjects)}</dd>
            </div>
            {interaction?.formOfWork === 'company' && interaction.numberOfEmployees && (
              <div>
                <dt>{intl.formatMessage(messages.employees)}</dt>
                <dd>{interaction.numberOfEmployees}</dd>
              </div>
            )}
          </dl>
          {onContact && (
            <Button type='button' onClick={onContact}>
              <span
                className={styles.chat}
                aria-hidden
                style={{ backgroundImage: `url("${chat.pathname}")` }}
              />
              {intl.formatMessage(messages.contact)}
            </Button>
          )}
        </div>
        {(description || Boolean(additional?.length)) && (
          <div className={styles.columns}>
            <div>
              {description && (
                <section className={styles.bio}>
                  <h2>{intl.formatMessage(messages.shortInfo)}</h2>
                  <p>{description}</p>
                </section>
              )}
              {additional?.length ? (
                <section className={styles.more}>
                  <h2>{intl.formatMessage(messages.additional)}</h2>
                  <ul>
                    {additional.map((item) => (
                      <li key={item.name}>{item.name}</li>
                    ))}
                  </ul>
                </section>
              ) : null}
            </div>
            {onContact && (
              <aside className={styles.note}>
                <div>
                  <Avatar name={name} url={photo} />
                  <div>
                    <strong>{name}</strong>
                    <br />
                    {intl.formatMessage(messages.role)}
                  </div>
                </div>
                <p>{intl.formatMessage(messages.note)}</p>
              </aside>
            )}
          </div>
        )}
        <Portfolio works={portfolio} />
      </div>
    </article>
  )
}
