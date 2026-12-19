import type { Specialist } from '@collaboration/client/specialist/detail/model'

import React               from 'react'

import { Box }             from '@serenity/ui/layout'
import { Link }            from '@serenity/ui/link'
import { Text }            from '@serenity/ui/text'
import { Condition }       from '@ui/condition'
import { intl }            from '@collaboration/client/intl'
import { heading }         from '@serenity/ui/layout'

import { section }         from '../layout.css.js'
import { more }            from './styles.css.js'
import { website }         from './website.js'
import messages            from './locales/messages.js'
export function About({ item }: { item: Specialist }) {
  const person = item.profile
  const url = website(person?.website)
  const phone = person?.contactInformation?.phone?.number
  const related = item.specialisation?.additional
  return (
    <>
      <Condition match={Boolean(item.description)}>
        <Box className={section} flexDirection='column'>
          <Text className={heading}>{intl.formatMessage(messages.shortInfo)}</Text>
          <Text>{item.description}</Text>
        </Box>
      </Condition>
      <Condition match={Boolean(phone)}>
        <Text>
          {intl.formatMessage(messages.phone)} {phone}
        </Text>
      </Condition>
      <Condition value={url}>{(href) => <Link href={href}>{person?.website}</Link>}</Condition>
      <Condition match={Boolean(related?.length)}>
        <Box flexDirection='column' className={section}>
          <Text className={heading}>{intl.formatMessage(messages.additional)}</Text>
          <Box className={more}>
            {related?.map((category) => (
              <Link
                key={category.id}
                href={`/specialists?catId=${encodeURIComponent(category.id)}`}
              >
                {category.name}
              </Link>
            ))}
          </Box>
        </Box>
      </Condition>
    </>
  )
}
