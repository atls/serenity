import type { IntlShape } from 'react-intl'

import { FlowNode }       from '@atls/next-identity-integration'
import { FlowSubmit }     from '@atls/next-identity-integration'
import React              from 'react'

import { Button }         from '@serenity/ui/button'
import { Input }          from '@serenity/ui/input'
import { Box }            from '@ui/layout'
import { Column }         from '@ui/layout'
import { Layout }         from '@ui/layout'
import { Row }            from '@ui/layout'
import { Link }           from '@ui/link'
import { Text }           from '@ui/text'
import { secondaryLink }  from '@serenity/ui/button'

import messages           from './messages.js'

export const Login = ({ intl }: { intl: IntlShape }) => (
  <FlowSubmit>
    {({ onSubmit }) => (
      <Box
        as='form'
        width={400}
        mx={[32, 0]}
        onSubmit={(event: React.SubmitEvent<HTMLFormElement>) => {
          event.preventDefault()
          onSubmit({ method: 'password' })
        }}
      >
        <Column>
          <Layout>
            <Text color='title' fontWeight='bold' fontSize='giant'>
              {intl.formatMessage(messages.signin)}
            </Text>
          </Layout>
          <Layout flexBasis={[32, 32, 40]} />
          <Layout>
            <FlowNode name='identifier'>
              {(field, value, onChange) => (
                <Input
                  {...field.attributes}
                  type='text'
                  autoComplete='username'
                  placeholder={intl.formatMessage(messages.login)}
                  value={value || ''}
                  onChange={(event) => {
                    onChange(event.currentTarget.value)
                  }}
                />
              )}
            </FlowNode>
          </Layout>
          <Layout flexBasis={30} />
          <Layout>
            <FlowNode name='password'>
              {(field, value, onChange) => (
                <Input
                  {...field.attributes}
                  type='password'
                  autoComplete='current-password'
                  value={value || ''}
                  placeholder={intl.formatMessage(messages.password)}
                  onChange={(event) => {
                    onChange(event.currentTarget.value)
                  }}
                />
              )}
            </FlowNode>
          </Layout>
          <Layout justifyContent='flex-end' mt={12}>
            <Link href='/auth/recovery' color='link'>
              {intl.formatMessage(messages.restore)}
            </Link>
          </Layout>
          <Layout flexBasis={24} />
          <Layout>
            <Row justifyContent='space-between'>
              <Layout flexBasis={['auto', 190]}>
                <a className={secondaryLink} href='/auth/registration'>
                  {intl.formatMessage(messages.signup)}
                </a>
              </Layout>
              <Layout flexBasis={120}>
                <Button fullWidth type='submit'>
                  {intl.formatMessage(messages.signin)}
                </Button>
              </Layout>
            </Row>
          </Layout>
        </Column>
      </Box>
    )}
  </FlowSubmit>
)
