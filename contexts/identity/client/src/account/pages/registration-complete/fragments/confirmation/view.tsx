import type { IntlShape } from 'react-intl'

import React              from 'react'

import { Box }            from '@ui/layout'
import { Column }         from '@ui/layout'
import { Layout }         from '@ui/layout'
import { Text }           from '@ui/text'
import { secondaryLink }  from '@serenity/ui/button'

import messages           from './messages.js'

export const RegistrationComplete = ({
  intl,
  accountUrl,
  siteUrl,
}: {
  intl: IntlShape
  accountUrl?: string
  siteUrl?: string
}) => (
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
)
