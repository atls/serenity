import type { IntlShape } from 'react-intl'

import React              from 'react'

import { Column }         from '@ui/layout'
import { Layout }         from '@ui/layout'
import { Text }           from '@ui/text'

import { answers }        from './answers.js'

export const Worksheet = ({ intl, value }: { intl: IntlShape; value?: string }) => {
  const rows = answers(value, (message) => intl.formatMessage(message))
  if (!rows.length) return null
  return (
    <Column>
      {rows.map(({ key, title, text }) => (
        <Column key={key}>
          <Layout>
            <Text fontWeight='medium' color='stormdust' lineHeight='medium'>
              {title}
            </Text>
          </Layout>
          <Layout flexBasis='6px' />
          <Layout>
            <Text fontSize='regular' lineHeight='medium'>
              {text}
            </Text>
          </Layout>
          <Layout flexBasis={27} />
        </Column>
      ))}
    </Column>
  )
}
