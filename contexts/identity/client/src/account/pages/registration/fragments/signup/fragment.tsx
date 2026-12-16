import { FlowNode }         from '@atls/next-identity-integration'
import { FlowNodeMessages } from '@atls/next-identity-integration'
import { useFlow }          from '@atls/next-identity-integration'
import { useSubmit }        from '@atls/next-identity-integration'
import { useEffect }        from 'react'
import { useState }         from 'react'
import { useIntl }          from 'react-intl'

import { Button }           from '@serenity/ui/button'
import { Input }            from '@serenity/ui/input'

import { RoleChoice }       from '../../../../features/role/index.js'
import { useRoleChoice }    from '../../../../features/role/index.js'
import messages             from '../../locales/messages.js'

export function RegistrationFragment() {
  const intl = useIntl()
  const role = useRoleChoice()
  const { flow, isValid } = useFlow()
  const { submitting, onSubmit } = useSubmit()
  const [confirm, setConfirm] = useState('')
  const [mismatch, setMismatch] = useState(false)
  useEffect(() => {
    if (isValid && !flow?.return_to) window.location.replace('/profile/settings')
  }, [flow, isValid])
  return (
    <>
      <a href='/auth/login' aria-label='Назад'>
        ←
      </a>
      <h1>{intl.formatMessage(messages.signup)}</h1>
      <form
        noValidate
        onSubmit={(event) => {
          event.preventDefault()
          if (submitting || !role.validate() || !flow) return
          const password = new FormData(event.currentTarget).get('password')
          const matches = Object.is(password, confirm)
          setMismatch(!matches)
          if (matches) onSubmit({ method: 'password' })
        }}
      >
        <RoleChoice {...role} />
        <FlowNode name='traits.email'>
          {({ attributes }, value, change) => (
            <Input
              {...attributes}
              autoComplete='email'
              type='email'
              placeholder={intl.formatMessage(messages.email)}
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
        <FlowNode name='password'>
          {({ attributes }, value, change) => (
            <Input
              {...attributes}
              autoComplete='new-password'
              type='password'
              placeholder={intl.formatMessage(messages.enterPassword)}
              value={value || ''}
              onChange={(event) => {
                change(event.currentTarget.value)
              }}
            />
          )}
        </FlowNode>
        <FlowNodeMessages name='password'>
          {(notices) => (
            <div role='alert'>
              {notices.map((notice) => (
                <p key={notice.id}>{notice.text}</p>
              ))}
            </div>
          )}
        </FlowNodeMessages>
        <Input
          type='password'
          autoComplete='new-password'
          placeholder={intl.formatMessage(messages.confirmPassword)}
          value={confirm}
          onChange={(event) => {
            setConfirm(event.currentTarget.value)
          }}
        />
        {mismatch && <p role='alert'>{intl.formatMessage(messages.passwordsDoNotMatch)}</p>}
        <Button fullWidth type='submit' disabled={!flow || submitting}>
          {intl.formatMessage(messages.createAccount)}
        </Button>
      </form>
    </>
  )
}
