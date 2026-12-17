import { useIntl }      from 'react-intl'
import React            from 'react'

import { PageMetadata } from '@ui/page-metadata'

import messages         from './locales/messages.js'

export const Metadata = () => {
  const intl = useIntl()

  const title = intl.formatMessage(messages.title)
  const description = intl.formatMessage(messages.description)

  return <PageMetadata title={title} description={description} />
}
