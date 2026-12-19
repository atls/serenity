import type { Specialist } from '@collaboration/client/specialist/detail/model'

import React               from 'react'

import { Box }             from '@serenity/ui/layout'
import { Portrait }        from '@serenity/ui/portrait'
import { Text }            from '@serenity/ui/text'
import { intl }            from '@collaboration/client/intl'
import { displayName }     from '@collaboration/client/specialist/name'
import { heading }         from '@serenity/ui/layout'
import { identity }        from '@serenity/ui/layout'
import { panel }           from '@serenity/ui/layout'

import { section }         from '../layout.css.js'
import messages            from './locales/messages.js'
export function Feedback({ item }: { item: Specialist }) {
  if (!item.reviews.length) return null
  return (
    <Box className={section} flexDirection='column'>
      <Text className={heading}>
        {intl.formatMessage(messages.reviews)} · {intl.formatNumber(item.reviewCount)}
      </Text>
      <Text>
        {intl.formatMessage(messages.rating)}: {intl.formatNumber(item.rating)}
      </Text>
      {item.reviews.map((review) => {
        const name =
          displayName({ profile: review.customer }) || intl.formatMessage(messages.unknownAuthor)
        return (
          <Box key={review.id} className={panel} flexDirection='column'>
            <Box className={identity}>
              <Portrait name={name} url={review.customer?.photo?.url} />
              <Text>{name}</Text>
              <Text>{intl.formatNumber(review.rating)}</Text>
            </Box>
            <Text>{review.comment}</Text>
          </Box>
        )
      })}
    </Box>
  )
}
