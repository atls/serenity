import type { IntlShape }        from 'react-intl'

import type { useSignUpProfile } from './hook/hook.js'

import React                     from 'react'

import { Button }                from '@ui/button'
import { SwitchButton }          from '@ui/button'
import { Condition }             from '@ui/condition'
import { Input }                 from '@ui/input'
import { Box }                   from '@ui/layout'
import { Column }                from '@ui/layout'
import { Layout }                from '@ui/layout'
import { Text }                  from '@ui/text'

import messages                  from './locales/messages.js'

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
          <Text color='white' fontWeight='bold' fontSize='giant'>
            {intl.formatMessage(messages.yourData)}
          </Text>
        </Layout>
        <Layout flexBasis={[24, 32, 32]} />
        <Layout>
          <SwitchButton value={type} onChange={onChangeType}>
            <Button value='specialist' size='large' fontWeight='medium'>
              {intl.formatMessage(messages.specialist)}
            </Button>
            <Button value='customer' size='large' fontWeight='medium'>
              {intl.formatMessage(messages.customer)}
            </Button>
          </SwitchButton>
        </Layout>
        <Layout flexBasis={24} />
        <Layout>
          <Input
            placeholder={intl.formatMessage(messages.firstName)}
            value={firstName}
            invalid={Boolean(errors.firstName)}
            onChange={onChangeFirstName}
            onEnter={submit}
          />
        </Layout>
        <Layout flexBasis={24}>
          <Condition match={Boolean(errors.firstName)}>
            <Column>
              <Layout flexBasis={4} />
              <Layout>
                <Text color='red' fontSize='tiny'>
                  {errors.firstName}
                </Text>
              </Layout>
            </Column>
          </Condition>
        </Layout>
        <Layout>
          <Input
            placeholder={intl.formatMessage(messages.lastName)}
            value={lastName}
            invalid={Boolean(errors.lastName)}
            onChange={onChangeLastName}
            onEnter={submit}
          />
        </Layout>
        <Layout flexBasis={24}>
          <Condition match={Boolean(errors.lastName)}>
            <Column>
              <Layout flexBasis={4} />
              <Layout>
                <Text color='red' fontSize='tiny'>
                  {errors.lastName}
                </Text>
              </Layout>
            </Column>
          </Condition>
        </Layout>
        <Layout>
          <Button fill size='large' color='chicago' fontWeight='medium' onClick={submit}>
            {intl.formatMessage(messages.save)}
          </Button>
        </Layout>
      </Column>
    </Box>
  )
}
