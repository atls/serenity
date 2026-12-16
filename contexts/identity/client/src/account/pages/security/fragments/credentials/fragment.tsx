import { FlowNode }      from '@atls/next-identity-integration'
import { FlowSubmit }    from '@atls/next-identity-integration'
import { useFlow }       from '@atls/next-identity-integration'
import { useFlowNode }   from '@atls/next-identity-integration'
import { useIntl }       from 'react-intl'
import React             from 'react'

import { Button }        from '@serenity/ui/button'
import { Input }         from '@serenity/ui/input'
import { ThemeSwitch }   from '@serenity/ui/theme-switch'

import * as password     from './password.css.js'
import { RoleChoice }    from '../../../../features/role/index.js'
import { AccessLayout }  from '../../../../widgets/access/index.js'
import { PasswordForm }  from './password.js'
import { useRoleChoice } from '../../../../features/role/index.js'
import { heading }       from '../../../../widgets/access/index.js'
import { fields }        from '../../../../widgets/access/index.js'
import messages          from './messages.js'

export const Credentials = () => {
  const role = useRoleChoice()
  const intl = useIntl()
  const { flow } = useFlow()
  const identity = flow && 'identity' in flow ? flow.identity : undefined
  const address = identity?.traits?.email
  const verified =
    typeof address === 'string' &&
    identity?.verifiable_addresses?.some(
      (item) => item.via === 'email' && item.value === address && item.verified
    )
  const passwordNode = useFlowNode('password')
  const recovering = flow?.ui.messages?.some((message) => message.id === 1060001)
  return (
    <AccessLayout>
      {recovering && (
        <div className={password.theme}>
          <ThemeSwitch />
        </div>
      )}

      {flow && passwordNode && (
        <div className={password.card}>
          <PasswordForm key={flow.id} intl={intl} />
        </div>
      )}
      {!recovering && (
        <FlowSubmit>
          {({ onSubmit, submitting }) => (
            <form
              className={fields}
              onSubmit={(event) => {
                event.preventDefault()
                if (!submitting && role.validate()) onSubmit({ method: 'profile' })
              }}
            >
              <h1 className={heading}>{intl.formatMessage(messages.profileSettings)}</h1>
              <RoleChoice {...role} />
              {typeof address === 'string' && (
                <p role='status'>
                  {verified ? (
                    'Почта подтверждена'
                  ) : (
                    <a href='/auth/verification'>Подтвердить почту</a>
                  )}
                </p>
              )}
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
              <Button disabled={submitting} fullWidth type='submit'>
                {intl.formatMessage(messages.save)}
              </Button>
            </form>
          )}
        </FlowSubmit>
      )}
    </AccessLayout>
  )
}
