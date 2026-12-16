import { FlowNode }         from '@atls/next-identity-integration'
import { FlowNodeMessages } from '@atls/next-identity-integration'
import { FlowMessages }     from '@atls/next-identity-integration'
import { useSubmit }        from '@atls/next-identity-integration'
import { useFlow }          from '@atls/next-identity-integration'
import { useIntl }          from 'react-intl'

import { Button }           from '@serenity/ui/button'
import { Input }            from '@serenity/ui/input'

import { recoveryMessage }  from './recovery-message.js'
import messages             from '../../locales/messages.js'

export function RecoveryFragment() {
  const intl = useIntl()
  const { flow } = useFlow()
  const { submitting, onSubmit } = useSubmit()
  return (
    <>
      <a href='/auth/login' aria-label='Назад'>
        ←
      </a>
      <h1>{intl.formatMessage(messages.resetPassword)}</h1>
      <form
        onSubmit={(event) => {
          event.preventDefault()
          if (flow && !submitting) onSubmit({ method: 'link' })
        }}
      >
        <FlowMessages>
          {(notices) => (
            <>
              {recoveryMessage(notices) === 'invalid' && (
                <p role='alert'>Ссылка недействительна или устарела. Запросите новую.</p>
              )}
              {recoveryMessage(notices) === 'error' && (
                <p role='alert'>Не удалось запросить письмо. Повторите попытку.</p>
              )}
              {recoveryMessage(notices) === 'sent' && (
                <p role='status'>Если адрес зарегистрирован, на него придёт письмо со ссылкой.</p>
              )}
            </>
          )}
        </FlowMessages>
        <FlowNode name='email'>
          {({ attributes }, value, change) => (
            <Input
              {...attributes}
              autoComplete='email'
              required
              type='email'
              placeholder={intl.formatMessage(messages.email)}
              value={value || ''}
              onChange={(event) => {
                change(event.currentTarget.value)
              }}
            />
          )}
        </FlowNode>
        <FlowNodeMessages name='email'>
          {(notices) => (
            <div role='alert'>
              {notices.some((notice) => notice.type === 'error') && 'Проверьте адрес почты'}
            </div>
          )}
        </FlowNodeMessages>
        <Button fullWidth type='submit' disabled={!flow || submitting}>
          {intl.formatMessage(messages.sendMail)}
        </Button>
      </form>
    </>
  )
}
