import type { Specialist } from '../../interfaces/detail.js'

import { useIntl }         from 'react-intl'
import React               from 'react'

import { Box }             from '@serenity/ui/layout'
import { Text }            from '@serenity/ui/text'
import { heading }         from '@serenity/ui/layout'
import Reviews             from '@fragments/reviews'

import { about }           from '../../styles.css.js'
import messages            from '../../locales/messages.js'
export function Feedback({ item }: { item: Specialist }) {
  const intl = useIntl()
  if (!item.reviews.length) return null
  return (
    <Box className={about} flexDirection='column'>
      <Text className={heading}>
        {intl.formatMessage(messages.reviews)} · {item.reviewCount}
      </Text>
      <Text>
        {intl.formatMessage(messages.rating)}: {item.rating}
      </Text>
      <Reviews reviews={item.reviews} />
    </Box>
  )
}
