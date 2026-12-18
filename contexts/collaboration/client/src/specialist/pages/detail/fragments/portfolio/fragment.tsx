import type { Work } from '../../interfaces/detail.js'

import { useIntl }   from 'react-intl'
import React         from 'react'

import { Section }   from '@serenity/ui/layout'
import { Text }      from '@serenity/ui/text'
import { heading }   from '@serenity/ui/layout'

import { Works }     from '../../../../widgets/portfolio/view.js'
import messages      from '../../locales/messages.js'
export function Portfolio({ works }: { works: Array<Work> }) {
  const intl = useIntl()
  if (!works.length) return null
  return (
    <Section flexDirection='column'>
      <Text className={heading}>{intl.formatMessage(messages.portfolio)}</Text>
      <Works works={works} />
    </Section>
  )
}
