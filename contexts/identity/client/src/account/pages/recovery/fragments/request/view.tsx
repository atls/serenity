import type { IntlShape } from 'react-intl'

import { FlowNode }       from '@atls/next-identity-integration'
import { FlowSubmit }     from '@atls/next-identity-integration'
import React              from 'react'

import { Button }         from '@serenity/ui/button'
import { Input }          from '@serenity/ui/input'
import { Box }            from '@ui/layout'
import { Column }         from '@ui/layout'
import { Layout }         from '@ui/layout'
import { Text }           from '@ui/text'

import messages           from './messages.js'

export const Recovery = ({ intl }: { intl: IntlShape }) => (
  <Box width={400} mx={[32, 0]}>
    <Column>
      <Layout>
        <Text color='title' fontWeight='bold' fontSize='giant'>
          {intl.formatMessage(messages.resetPassword)}
        </Text>
      </Layout>
      <Layout flexBasis={[32, 32, 32]} />
      <Layout>
        <FlowNode name='email'>
          {({ attributes }, value, onChange) => (
            <Input
              {...attributes}
              type='email'
              placeholder={intl.formatMessage(messages.email)}
              value={value}
              onChange={(event) => {
                onChange(event.currentTarget.value)
              }}
            />
          )}
        </FlowNode>
      </Layout>
      <Layout flexBasis={24} />
      <Layout>
        <FlowSubmit>
          {({ onSubmit }) => (
            <Button
              fullWidth
              onClick={() => {
                onSubmit({ method: 'link' })
              }}
            >
              {intl.formatMessage(messages.sendMail)}
            </Button>
          )}
        </FlowSubmit>
      </Layout>
    </Column>
  </Box>
)
