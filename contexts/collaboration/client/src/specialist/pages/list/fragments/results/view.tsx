import type { PublicSpecialistFragment } from '@serenity/api/serenity/public'
import type { ActiveChat }               from '@ui/chat'
import type { IntlShape }                from 'react-intl'

import React                             from 'react'

import { Button }                        from '@serenity/ui/button'

import * as styles                       from './styles.css.js'
import { Avatar }                        from '../../../../entities/profile/index.js'
import { displayName }                   from '../../../../entities/profile/index.js'
import messages                          from '../../locales/results.js'

interface Props {
  intl: IntlShape
  specialists: Array<PublicSpecialistFragment>
  owner: string | null
  onContact: ((person: ActiveChat) => void) | null
}

export function Specialists({ intl, specialists, owner, onContact }: Props) {
  return (
    <ul className={styles.list}>
      {specialists.map((item) => {
        const name = displayName(item) || intl.formatMessage(messages.fallback)
        const photo = item.profile.photo?.url
        const works = item.portfolio.filter((work) => work.images[0]?.url).slice(0, 3)
        const href = `/specialists/${encodeURIComponent(item.id)}`
        return (
          <li key={item.id} className={styles.card}>
            <div className={styles.header}>
              <Avatar url={photo} name={name} />
              <div className={styles.summary}>
                <a href={href} className={styles.link}>
                  {name}
                </a>
                {item.specialisation?.main?.length ? (
                  <div>{item.specialisation.main.map((service) => service.name).join(', ')}</div>
                ) : null}
              </div>
              {onContact && item.id !== owner && (
                <Button
                  type='button'
                  onClick={() => {
                    onContact({ id: item.id, name, photo: photo ?? null })
                  }}
                >
                  {intl.formatMessage(messages.contact)}
                </Button>
              )}
            </div>
            {item.description && <p className={styles.description}>{item.description}</p>}
            {works.length > 0 && (
              <div className={styles.works}>
                {works.map((work) => (
                  <a key={work.id} href={href} aria-label={work.name}>
                    <picture>
                      <img loading='lazy' src={work.images[0].url} alt={work.name} />
                    </picture>
                  </a>
                ))}
              </div>
            )}
          </li>
        )
      })}
    </ul>
  )
}
