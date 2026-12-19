import type { Specialist } from '../../interfaces/detail.js'

import { useIntl }         from 'react-intl'
import React               from 'react'

import { Box }             from '@serenity/ui/layout'
import { Portrait }        from '@serenity/ui/portrait'
import { Text }            from '@serenity/ui/text'
import { displayName }     from '@collaboration/client/specialist/name'
import { heading }         from '@serenity/ui/layout'
import { identity }        from '@serenity/ui/layout'
import { panel }           from '@serenity/ui/layout'

import { about }           from '../../styles.css.js'
import messages            from '../../locales/messages.js'
export function Feedback({ item }: { item: Specialist }) {
  const intl = useIntl()
  if (!item.reviews.length) return null
  return (
    <Box className={about} flexDirection='column'>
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
