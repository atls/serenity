import { FlowNode }      from '@atls/next-identity-integration'
import { FlowSubmit }    from '@atls/next-identity-integration'
import { FlowMessages }  from '@atls/next-identity-integration'
import { useIntl }       from 'react-intl'
import React             from 'react'

import { Button }        from '@serenity/ui/button'
import { Input }         from '@serenity/ui/input'
import { secondaryLink } from '@serenity/ui/button'

import messages          from '../../locales/messages.js'

export function LoginFragment({ back, registration }: { back: string; registration: string }) {
  const intl = useIntl()
  return (
    <>
      <a href={back} aria-label='Назад'>
        ←
      </a>
      <h1>{intl.formatMessage(messages.signin)}</h1>
      <FlowSubmit>
        {({ onSubmit, submitting }) => (
          <form
            onSubmit={(event) => {
              event.preventDefault()
              if (!submitting) onSubmit({ method: 'password' })
            }}
          >
            <FlowNode name='identifier'>
              {({ attributes }, value, change) => (
                <Input
                  {...attributes}
                  required
                  type='text'
                  autoComplete='username'
                  placeholder={intl.formatMessage(messages.login)}
                  value={value || ''}
                  onChange={(event) => {
                    change(event.currentTarget.value)
                  }}
                />
              )}
            </FlowNode>
            <FlowNode name='password'>
              {({ attributes }, value, change) => (
                <Input
                  {...attributes}
                  required
                  type='password'
                  autoComplete='current-password'
                  placeholder={intl.formatMessage(messages.password)}
                  value={value || ''}
                  onChange={(event) => {
                    change(event.currentTarget.value)
                  }}
                />
              )}
            </FlowNode>
            <FlowMessages>
              {(notices) => (
                <div role='alert'>
                  {notices.some((notice) => notice.type === 'error') && 'Проверьте логин и пароль'}
                </div>
              )}
            </FlowMessages>
            <a href='/auth/recovery'>{intl.formatMessage(messages.restore)}</a>
            <Button fullWidth disabled={submitting} type='submit'>
              {intl.formatMessage(messages.signin)}
            </Button>
            <a className={secondaryLink} href={registration}>
              {intl.formatMessage(messages.signup)}
            </a>
          </form>
        )}
      </FlowSubmit>
    </>
  )
}
