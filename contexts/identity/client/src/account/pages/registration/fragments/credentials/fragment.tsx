import { FlowNode }         from '@atls/next-identity-integration'
import { FlowSubmit }       from '@atls/next-identity-integration'
import { FlowNodeMessages } from '@atls/next-identity-integration'
import { useState }         from 'react'
import { useIntl }          from 'react-intl'
import React                from 'react'

import { Button }           from '@serenity/ui/button'
import { Input }            from '@serenity/ui/input'
import { Condition }        from '@ui/condition'
import { Box }              from '@ui/layout'
import { Column }           from '@ui/layout'
import { Layout }           from '@ui/layout'
import { Text }             from '@ui/text'

import { RoleChoice }       from '../../../../features/role/index.js'
import { useRoleChoice }    from '../../../../features/role/index.js'
import messages             from './messages.js'

export default function Registration() {
  const intl = useIntl()
  const role = useRoleChoice()
  const [password, setPassword] = useState<string>('')
  const [confirmPassword, setConfirmPassword] = useState<string>('')
  const [mismatch, setMismatch] = useState(false)

  return (
    <Box width={400} mx={[32, 0]}>
      <Column>
        <Layout>
          <Text color='title' fontWeight='bold' fontSize='giant'>
            {intl.formatMessage(messages.signup)}
          </Text>
        </Layout>
        <Layout flexBasis={[32, 32, 32]} />
        <RoleChoice {...role} />
        <Layout>
          <FlowNode name='traits.email'>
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
          <FlowNode name='password'>
            {({ attributes }, value, onChange) => (
              <Input
                {...attributes}
                type='password'
                placeholder={intl.formatMessage(messages.enterPassword)}
                value={value}
                onChange={(event) => {
                  const newValue = event.currentTarget.value
                  setMismatch(false)
                  setPassword(newValue)
                  onChange(newValue)
                }}
              />
            )}
          </FlowNode>
        </Layout>
        <Layout flexBasis={24} />
        <FlowNodeMessages name='password'>
          {(errors) => (
            <Column>
              {errors.map(({ id, type, text }) => (
                <Layout key={id}>
                  <Text color={type === 'error' ? 'red' : 'title'}>{text}</Text>
                </Layout>
              ))}
            </Column>
          )}
        </FlowNodeMessages>
        <Layout>
          <Input
            placeholder={intl.formatMessage(messages.confirmPassword)}
            value={confirmPassword}
            type='password'
            onChange={(event) => {
              setMismatch(false)
              setConfirmPassword(event.currentTarget.value)
            }}
          />
        </Layout>
        <Condition match={mismatch}>
          <Layout flexBasis={12} />
          <div role='alert'>
            <Text color='red'>{intl.formatMessage(messages.passwordsDoNotMatch)}</Text>
          </div>
        </Condition>
        <Layout flexBasis={mismatch ? 12 : 30} />
        <Layout>
          <FlowSubmit>
            {({ onSubmit, submitting }) => (
              <Button
                fullWidth
                disabled={submitting}
                onClick={() => {
                  if (!role.validate()) return
                  const matches = Object.is(password, confirmPassword)
                  setMismatch(!matches)
                  if (matches) {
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
