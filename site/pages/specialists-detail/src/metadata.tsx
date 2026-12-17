import { useIntl }      from 'react-intl'
import React            from 'react'

import { PageMetadata } from '@ui/page-metadata'

import messages         from './locales/messages.js'

export const Metadata = ({ label }: { label?: string }) => {
  const intl = useIntl()

  const title = label?.trim() || intl.formatMessage(messages.title)
  const description = intl.formatMessage(messages.description)

  return <PageMetadata title={title} description={description} />
}
