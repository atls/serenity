import { useIntl }       from 'react-intl'
import React             from 'react'

import { Signature }     from '@serenity/ui/brand'
import { Box }           from '@ui/layout'
import { Column }        from '@ui/layout'
import { Layout }        from '@ui/layout'
import { PageMetadata }  from '@ui/page-metadata'
import { Text }          from '@ui/text'
import { secondaryLink } from '@serenity/ui/button'

import messages          from './locales/confirmation.js'
import metadata          from './locales/metadata.js'

export default function Complete({
  accountUrl,
  siteUrl,
}: {
  accountUrl?: string
  siteUrl?: string
}) {
  const intl = useIntl()
  return (
    <Box bg='account' minHeight='100vh'>
      <PageMetadata
        title={intl.formatMessage(metadata.title)}
        description={intl.formatMessage(metadata.description)}
      />
      <Column>
        <Layout flexGrow={1} />
        <Layout justifyContent='center'>
          <Signature />
        </Layout>
        <Layout flexGrow={2} />
        <Layout justifyContent='center'>
          <Box width={400} mx={[32, 0]}>
            <Column>
              <Layout>
                <Text color='title' fontWeight='bold' fontSize='giant'>
                  {intl.formatMessage(messages.welcome)}
                </Text>
              </Layout>
              <Layout flexBasis={[32, 32, 40]} />
              <Layout>
                <a className={secondaryLink} href={accountUrl}>
                  {intl.formatMessage(messages.openProfile)}
                </a>
              </Layout>
              <Layout flexBasis={24} />
              <Layout>
                <a className={secondaryLink} href={siteUrl}>
                  {intl.formatMessage(messages.backToMain)}
                </a>
              </Layout>
            </Column>
          </Box>
        </Layout>
        <Layout flexGrow={3} />
      </Column>
    </Box>
  )
}
