import type { Work } from '@collaboration/client/specialist/detail/model'

import React         from 'react'

import { Works }     from '@collaboration/client/specialist/portfolio'
import { Section }   from '@serenity/ui/layout'
import { Text }      from '@serenity/ui/text'
import { intl }      from '@collaboration/client/intl'
import { heading }   from '@serenity/ui/layout'

import messages      from './locales/messages.js'
export function Portfolio({ works }: { works: Array<Work> }) {
  if (!works.length) return null
  return (
    <Section flexDirection='column'>
      <Text className={heading}>{intl.formatMessage(messages.portfolio)}</Text>
      <Works works={works} />
    </Section>
  )
}
