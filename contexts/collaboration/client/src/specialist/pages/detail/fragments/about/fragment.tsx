import type { Specialist } from '../../interfaces/detail.js'

import { useIntl }         from 'react-intl'
import React               from 'react'

import { Box }             from '@serenity/ui/layout'
import { Link }            from '@serenity/ui/link'
import { Text }            from '@serenity/ui/text'
import { heading }         from '@serenity/ui/layout'

import { about }           from '../../styles.css.js'
import { more }            from '../../styles.css.js'
import { website }         from './website.js'
import messages            from '../../locales/messages.js'
export function About({ item }: { item: Specialist }) {
  const intl = useIntl()
  const person = item.profile
  const url = website(person.website)
  const phone = person.contactInformation?.phone?.number
  const related = item.specialisation?.additional
  return (
    <>
      {item.description && (
        <Box className={about} flexDirection='column'>
          <Text className={heading}>{intl.formatMessage(messages.shortInfo)}</Text>
          <Text>{item.description}</Text>
        </Box>
      )}
      {phone && (
        <Text>
          {intl.formatMessage(messages.phone)} {phone}
        </Text>
      )}
      {url && <Link href={url}>{person.website}</Link>}
      {related && related.length > 0 && (
        <Box flexDirection='column' className={about}>
          <Text className={heading}>{intl.formatMessage(messages.additional)}</Text>
          <Box className={more}>
            {related.map((category) => (
              <Link
                key={category.id}
                href={`/specialists?catId=${encodeURIComponent(category.id)}`}
              >
                {category.name}
              </Link>
            ))}
          </Box>
        </Box>
      )}
    </>
  )
}
