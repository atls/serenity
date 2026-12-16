import type { IntlShape } from 'react-intl'

import React              from 'react'

import { Box }            from '@ui/layout'
import { Column }         from '@ui/layout'
import { Layout }         from '@ui/layout'
import { Text }           from '@ui/text'
import { secondaryLink }  from '@serenity/ui/button'

import messages           from './messages.js'

export const RecoveryComplete = ({ intl, siteUrl }: { intl: IntlShape; siteUrl?: string }) => (
  <Box width={400} mx={[32, 0]}>
    <Column>
      <Layout>
        <Text color='title' fontWeight='bold' fontSize='giant'>
          {intl.formatMessage(messages.resetPassword)}
        </Text>
      </Layout>
      <Layout flexBasis={[24, 24, 32]} />
      <Layout>
        <Text color='title' fontSize='medium'>
          {intl.formatMessage(messages.description)}
        </Text>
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
