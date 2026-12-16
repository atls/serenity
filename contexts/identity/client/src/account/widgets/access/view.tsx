import type { ReactNode } from 'react'

import { useIntl }        from 'react-intl'
import React              from 'react'

import { Link }           from '@serenity/ui/link'
import { Title }          from '@serenity/ui/text'

import * as styles        from './styles.css.js'
import { messages }       from './locales/messages.js'

export function AccessHeading({ back, children }: { back?: string; children: ReactNode }) {
  const intl = useIntl()
  return (
    <>
      {back && (
        <Link href={back} className={styles.back} aria-label={intl.formatMessage(messages.back)}>
          ←
        </Link>
      )}
      <Title className={styles.heading}>{children}</Title>
    </>
  )
}
