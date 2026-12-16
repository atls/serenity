import type { IntlShape }        from 'react-intl'

import type { useSignUpProfile } from './useSignUpProfile.js'

import React                     from 'react'

import { Button }                from '@serenity/ui/button'
import { Input }                 from '@serenity/ui/input'
import { Box }                   from '@ui/layout'
import { Column }                from '@ui/layout'
import { Layout }                from '@ui/layout'
import { Text }                  from '@ui/text'

import messages                  from './messages.js'

export const SignUpProfile = ({
  intl,
  type,
  firstName,
  lastName,
  errors = {},
  onChangeType,
  onChangeFirstName,
  onChangeLastName,
  onCreate,
}: ReturnType<typeof useSignUpProfile> & { intl: IntlShape }) => {
  const submit = () => {
    onCreate().catch((error: unknown) => {
      window.reportError(error)
    })
  }
  return (
    <Box width={400} mx={[32, 0]}>
      <Column>
        <Layout>
          <Text color='title' fontWeight='bold' fontSize='giant'>
            {intl.formatMessage(messages.yourData)}
          </Text>
        </Layout>
        <Layout flexBasis={[24, 32, 32]} />
        <Layout>
          <div>
            <Button
              type='button'
              selected={type === 'specialist'}
              aria-pressed={type === 'specialist'}
              onClick={() => {
                onChangeType('specialist')
              }}
            >
              {intl.formatMessage(messages.specialist)}
            </Button>
            <Button
              type='button'
              selected={type === 'customer'}
              aria-pressed={type === 'customer'}
              onClick={() => {
                onChangeType('customer')
              }}
            >
              {intl.formatMessage(messages.customer)}
            </Button>
          </div>
        </Layout>
        <Layout flexBasis={24} />
        <Layout>
          <Input
            placeholder={intl.formatMessage(messages.firstName)}
            value={firstName}
            aria-invalid={Boolean(errors.firstName)}
            onChange={(event) => {
              onChangeFirstName(event.currentTarget.value)
            }}
            onKeyDown={(event) => {
              if (event.key === 'Enter') submit()
            }}
          />
        </Layout>
        <Layout flexBasis={24}>
          {errors.firstName && (
            <Column>
              <Layout flexBasis={4} />
              <Layout>
                <Text color='red' fontSize='tiny'>
                  {errors.firstName}
                </Text>
              </Layout>
            </Column>
          )}
        </Layout>
        <Layout>
          <Input
            placeholder={intl.formatMessage(messages.lastName)}
            value={lastName}
            aria-invalid={Boolean(errors.lastName)}
            onChange={(event) => {
              onChangeLastName(event.currentTarget.value)
            }}
            onKeyDown={(event) => {
              if (event.key === 'Enter') submit()
            }}
          />
        </Layout>
        <Layout flexBasis={24}>
          {errors.lastName && (
            <Column>
              <Layout flexBasis={4} />
              <Layout>
                <Text color='red' fontSize='tiny'>
                  {errors.lastName}
                </Text>
              </Layout>
            </Column>
          )}
        </Layout>
        <Layout>
          <Button type='button' onClick={submit}>
            {intl.formatMessage(messages.save)}
          </Button>
        </Layout>
      </Column>
    </Box>
  )
}
