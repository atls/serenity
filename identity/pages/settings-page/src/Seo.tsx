import { useIntl } from 'react-intl'
import React       from 'react'
import Head from 'next/head.js'

import messages    from './messages.js'

export const Seo = () => {
  const intl = useIntl()

  const title = intl.formatMessage(messages.title)
  const description = intl.formatMessage(messages.description)

  return (
    <Head>
      <title>{`${title} | ${title}`}</title>
      <meta key='description' name='description' content={description} />
      <meta key='og:title' property='og:title' content={title} />
      <meta key='og:description' property='og:description' content={description} />
      <meta key='og:type' property='og:type' content='website' />
      <meta key='twitter:card' name='twitter:card' content='summary' />
      <meta key='twitter:title' name='twitter:title' content={title} />
      <meta key='twitter:description' name='twitter:description' content={description} />
    </Head>
  )
}
