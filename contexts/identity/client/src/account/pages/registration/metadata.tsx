import { useIntl }      from 'react-intl'
import React            from 'react'

import { PageMetadata } from '@ui/page-metadata'

import messages         from './messages.js'

export const Seo = () => {
  const intl = useIntl()

  const title = intl.formatMessage(messages.title)
  const description = intl.formatMessage(messages.description)

  return <PageMetadata title={title} description={description} />
}
