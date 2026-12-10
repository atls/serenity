import type { FC }                 from 'react'

import type { FieldMessagesProps } from './messages.interfaces.js'

import React                       from 'react'

import { Column }                  from '@ui/layout'
import { Layout }                  from '@ui/layout'
import { Text }                    from '@ui/text'

const FieldMessages: FC<FieldMessagesProps> = ({ messages = [] }) => (
  <Column>
    {messages.map((message) => (
      <Layout key={message?.text}>
        <Text key={message?.id} color={message?.type === 'error' ? 'red' : ''}>
          {message?.text}
        </Text>
      </Layout>
    ))}
  </Column>
)

export { FieldMessages }
