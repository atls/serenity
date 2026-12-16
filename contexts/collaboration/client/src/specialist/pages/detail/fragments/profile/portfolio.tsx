import type { PublicSpecialistFragment } from '@serenity/api/serenity/public'

import { useState }                      from 'react'
import { useRef }                        from 'react'
import { useIntl }                       from 'react-intl'
import React                             from 'react'

import { Button }                        from '@serenity/ui/button'

import * as styles                       from './styles.css.js'
import { Viewer }                        from './viewer.js'
import messages                          from './messages.js'

const forward = new URL('./assets/forward.svg', import.meta.url)

export function Portfolio({ works }: { works: PublicSpecialistFragment['portfolio'] }) {
  const intl = useIntl()
  const [expanded, setExpanded] = useState(false)
  const [selected, setSelected] = useState<string>()
  const rail = useRef<HTMLUListElement>(null)
  const current = works.find((work) => work.id === selected)
  const browse = () => {
    const element = rail.current
    if (!element) return
    if (element.scrollLeft + element.clientWidth >= element.scrollWidth - 1)
      element.scrollTo({ left: 0 })
    else element.scrollBy({ left: element.firstElementChild?.clientWidth ?? element.clientWidth })
  }
  return (
    <section id='portfolio' className={styles.portfolio}>
      <header className={styles.portfolioTitle}>
        <h2>{intl.formatMessage(messages.portfolio)}</h2>
        {works.length > 1 && (
          <Button
            selected
            type='button'
            aria-expanded={expanded}
            onClick={() => {
              setExpanded(!expanded)
            }}
          >
            {intl.formatMessage(expanded ? messages.less : messages.allWorks)}
          </Button>
        )}
      </header>
      {!works.length && <p>{intl.formatMessage(messages.empty)}</p>}
      {works.length > 0 && (
        <div className={styles.frame}>
          <ul ref={rail} className={expanded ? styles.grid : styles.rail}>
            {works.map((work) => (
              <li key={work.id}>
                {work.images[0]?.url ? (
                  <button
                    className={styles.cover}
                    type='button'
                    onClick={() => {
                      setSelected(work.id)
                    }}
                  >
                    <picture>
                      <img loading='lazy' src={work.images[0].url} alt='' />
                    </picture>
                    <span>{work.name}</span>
                  </button>
                ) : (
                  <div className={styles.cover}>
                    <div className={styles.blank}>{intl.formatMessage(messages.noPhoto)}</div>
                    <span>{work.name}</span>
                  </div>
                )}
              </li>
            ))}
          </ul>
          {!expanded && works.length > 2 && (
            <button
              type='button'
              aria-label={intl.formatMessage(messages.next)}
              className={styles.forward}
              style={{ backgroundImage: `url("${forward.pathname}")` }}
              onClick={browse}
            />
          )}
        </div>
      )}
      {current && (
        <Viewer
          key={current.id}
          work={current}
          onClose={() => {
            setSelected(undefined)
          }}
        />
      )}
    </section>
  )
}
