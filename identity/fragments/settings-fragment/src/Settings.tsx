import type { IntlShape } from 'react-intl'

import { FlowNode }       from '@atls/next-identity-integration'
import { FlowSubmit }     from '@atls/next-identity-integration'
import { useFlow }        from '@atls/next-identity-integration'
import React              from 'react'

import { RoleChoice }     from '@identity/client/account/role'
import { Button }         from '@serenity/ui/button'
import { Input }          from '@serenity/ui/input'
import { ThemeSwitch }    from '@serenity/ui/theme-switch'
import { Box }            from '@ui/layout'
import { Column }         from '@ui/layout'
import { Layout }         from '@ui/layout'
import { Text }           from '@ui/text'
import { useRoleChoice }  from '@identity/client/account/role'

import * as styles        from './password.css.js'
import { PasswordForm }   from './PasswordForm.js'
import messages           from './messages.js'

export const Settings = ({ intl }: { intl: IntlShape }) => {
  const role = useRoleChoice()
  const { flow } = useFlow()
  const identity = flow && 'identity' in flow ? flow.identity : undefined
  const address = identity?.traits?.email
  const verified =
    typeof address === 'string' &&
    identity?.verifiable_addresses?.some(
      (item) => item.via === 'email' && item.value === address && item.verified
    )
  if (flow?.ui.messages?.some((message) => message.id === 1060001)) {
    return (
      <>
        <div className={styles.theme}>
          <ThemeSwitch />
        </div>
        <div className={styles.card}>
          <PasswordForm intl={intl} />
        </div>
      </>
    )
  }
  return (
    <Box width={400} mx={[32, 0]}>
      <Column>
        <PasswordForm intl={intl} />
        <Layout flexBasis={32} />
        <Layout>
          <Text color='title' fontWeight='bold' fontSize='giant'>
            {intl.formatMessage(messages.profileSettings)}
          </Text>
        </Layout>
        <Layout flexBasis={[32, 32, 32]} />
        <RoleChoice {...role} />
        {typeof address === 'string' && (
          <p role='status'>
            {verified ? 'Почта подтверждена' : <a href='/auth/verification'>Подтвердить почту</a>}
          </p>
        )}
        <Layout>
          <FlowNode name='traits.email'>
            {({ attributes }, value, onChange) => (
              <Input
                {...attributes}
                type='email'
                placeholder={intl.formatMessage(messages.enterNewEmail)}
                value={value}
                onChange={(event) => {
                  onChange(event.currentTarget.value)
                }}
              />
            )}
          </FlowNode>
        </Layout>
        <Layout flexBasis={30} />
        <Layout>
          <FlowSubmit>
            {({ onSubmit, submitting }) => (
              <Button
                disabled={submitting}
                fullWidth
                type='submit'
                onClick={() => {
                  if (role.validate()) onSubmit({ method: 'profile' })
                }}
              >
                {intl.formatMessage(messages.save)}
              </Button>
            )}
          </FlowSubmit>
        </Layout>
      </Column>
    </Box>
  )
}
