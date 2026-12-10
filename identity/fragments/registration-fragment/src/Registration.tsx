import type { IntlShape }   from 'react-intl'

import { FlowNode }         from '@atls/next-identity-integration'
import { FlowSubmit }       from '@atls/next-identity-integration'
import { FlowNodeMessages } from '@atls/next-identity-integration'
import { useState }         from 'react'
import React                from 'react'

import { FieldMessages }    from '@identity/messages-fragment'
import { Button }           from '@ui/button'
import { Condition }        from '@ui/condition'
import { Input }            from '@ui/input'
import { Box }              from '@ui/layout'
import { Column }           from '@ui/layout'
import { Layout }           from '@ui/layout'
import { Text }             from '@ui/text'

import messages             from './messages.js'

interface Message {
  id: string
  type: 'error'
  text: string
}

export const Registration = ({ intl }: { intl: IntlShape }) => {
  const [password, setPassword] = useState<string>('')
  const [confirmPassword, setConfirmPassword] = useState<string>('')
  const [message, setMessage] = useState<Message | null>(null)

  return (
    <Box width={400} mx={[32, 0]}>
      <Column>
        <Layout>
          <Text color='white' fontWeight='bold' fontSize='giant'>
            {intl.formatMessage(messages.signup)}
          </Text>
        </Layout>
        <Layout flexBasis={[32, 32, 32]} />
        <Layout>
          <FlowNode name='traits.email'>
            {({ attributes }, value, onChange) => (
              <Input
                {...attributes}
                placeholder={intl.formatMessage(messages.email)}
                value={value}
                onChange={onChange}
              />
            )}
          </FlowNode>
        </Layout>
        <Layout flexBasis={24} />
        <Layout>
          <FlowNode name='password'>
            {({ attributes }, value, onChange) => (
              <Input
                {...attributes}
                placeholder={intl.formatMessage(messages.enterPassword)}
                value={value}
                onChange={(newValue: string) => {
                  setPassword(newValue)
                  onChange(newValue)
                }}
              />
            )}
          </FlowNode>
        </Layout>
        <Layout flexBasis={24} />
        <FlowNodeMessages name='password'>
          {(infoMessages) => <FieldMessages messages={infoMessages} />}
        </FlowNodeMessages>
        <Layout>
          <Input
            placeholder={intl.formatMessage(messages.confirmPassword)}
            value={confirmPassword}
            type='password'
            onChange={setConfirmPassword}
          />
        </Layout>
        <Condition match={Boolean(message)}>
          <Layout flexBasis={12} />
          <FieldMessages messages={message ? [message] : []} />
        </Condition>
        <Layout flexBasis={!message ? 30 : 12} />
        <Layout>
          <FlowSubmit>
            {({ onSubmit }) => (
              <Button
                fill
                size='large'
                color='chicago'
                fontWeight='medium'
                onClick={() => {
                  if (!Object.is(password, confirmPassword)) {
                    setMessage({
                      id: 'confirm',
                      type: 'error',
                      text: intl.formatMessage(messages.passwordsDoNotMatch),
                    })
                  } else {
                    setMessage(null)
                    onSubmit({ method: 'password' })
                  }
                }}
              >
                {intl.formatMessage(messages.createAccount)}
              </Button>
            )}
          </FlowSubmit>
        </Layout>
      </Column>
    </Box>
  )
}
