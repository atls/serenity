import { FlowNode }         from '@atls/next-identity-integration'
import { FlowNodeMessages } from '@atls/next-identity-integration'
import { useFlow }          from '@atls/next-identity-integration'
import { useSubmit }        from '@atls/next-identity-integration'
import { useIntl }          from 'react-intl'

import { Button }           from '@serenity/ui/button'
import { Input }            from '@serenity/ui/input'

import { RoleChoice }       from '../../../../features/role/index.js'
import { PasswordForm }     from './password.js'
import { useRoleChoice }    from '../../../../features/role/index.js'
import messages             from '../../locales/messages.js'

export function SecurityFragment() {
  const intl = useIntl()
  const { submitting, onSubmit } = useSubmit()
  const role = useRoleChoice()
  const { flow } = useFlow()
  const identity = flow && 'identity' in flow ? flow.identity : undefined
  const address = identity?.traits?.email
  const verified =
    typeof address === 'string' &&
    identity?.verifiable_addresses?.some(
      (item) => item.via === 'email' && item.value === address && item.verified
    )

  const recovery = flow?.ui.messages?.some((message) => message.id === 1060001)
  if (recovery) return <PasswordForm intl={intl} />
  return (
    <>
      <a href='/auth/login' aria-label='Назад'>
        ←
      </a>
      <h1>{intl.formatMessage(messages.profileSettings)}</h1>
      <form
        onSubmit={(event) => {
          event.preventDefault()
          if (flow && !submitting && role.validate()) onSubmit({ method: 'profile' })
        }}
      >
        <RoleChoice {...role} />
        {typeof address === 'string' && (
          <p role='status'>
            {verified ? 'Почта подтверждена' : <a href='/auth/verification'>Подтвердить почту</a>}
          </p>
        )}

        <FlowNode name='traits.email'>
          {({ attributes }, value, change) => (
            <Input
              {...attributes}
              type='email'
              required
              autoComplete='email'
              placeholder={intl.formatMessage(messages.enterNewEmail)}
              value={value || ''}
              onChange={(event) => {
                change(event.currentTarget.value)
              }}
            />
          )}
        </FlowNode>
        <FlowNodeMessages name='traits.email'>
          {(notices) => (
            <div role='alert'>
              {notices.some((notice) => notice.type === 'error') && 'Проверьте адрес почты'}
            </div>
          )}
        </FlowNodeMessages>
        <Button fullWidth disabled={!flow || submitting} type='submit'>
          {intl.formatMessage(messages.save)}
        </Button>
      </form>
      <PasswordForm intl={intl} />
    </>
  )
}
