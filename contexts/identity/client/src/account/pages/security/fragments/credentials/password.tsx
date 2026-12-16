import type { IntlShape }  from 'react-intl'

import { useFlow }         from '@atls/next-identity-integration'
import { useFlowNode }     from '@atls/next-identity-integration'
import { useKratosClient } from '@atls/next-identity-integration'
import { useState }        from 'react'
import React               from 'react'

import { Button }          from '@serenity/ui/button'
import { Input }           from '@serenity/ui/input'

import * as styles         from './password.css.js'
import { refreshLocation } from './refresh.js'
import messages            from './messages.js'

export const PasswordForm = ({ intl }: { intl: IntlShape }) => {
  const { flow } = useFlow()
  const node = useFlowNode('password')
  const csrf = useFlowNode('csrf_token')
  const { kratosClient } = useKratosClient()
  const [state, setState] = useState<'error' | 'mismatch' | 'pending' | 'saved' | null>(null)
  if (
    !flow ||
    !node ||
    !csrf ||
    !('value' in csrf.attributes) ||
    typeof csrf.attributes.value !== 'string'
  )
    return null
  const csrfToken = csrf.attributes.value
  if (state === 'saved')
    return (
      <p role='status'>
        Пароль изменён. <a href='/signin'>Войти с новым паролем</a>
      </p>
    )
  return (
    <form
      className={styles.form}
      onSubmit={(event) => {
        event.preventDefault()
        if (state === 'pending') return
        const form = event.currentTarget
        const data = new FormData(form)
        const password = data.get('password')
        if (typeof password !== 'string' || !password || password !== data.get('confirmation')) {
          setState('mismatch')
          return
        }
        setState('pending')
        kratosClient
          .updateSettingsFlow(
            {
              flow: flow.id,
              updateSettingsFlowBody: { method: 'password', password, csrf_token: csrfToken },
            },
            { withCredentials: true }
          )
          .then(({ data: updated }) => {
            if (updated.state !== 'success') {
              setState('error')
              return
            }
            form.reset()
            setState('saved')
          })
          .catch((error: unknown) => {
            const location = refreshLocation(error, window.location.origin, flow.id)
            if (location) {
              form.reset()
              window.location.assign(location)
              return
            }
            setState('error')
          })
      }}
    >
      <div>
        <h2 className={styles.heading}>Новый пароль</h2>
        <p className={styles.intro}>Придумайте новый пароль для входа в аккаунт.</p>
      </div>
      <Input
        type='password'
        name='password'
        autoComplete='new-password'
        required
        placeholder='Новый пароль'
      />
      <Input
        type='password'
        name='confirmation'
        autoComplete='new-password'
        required
        placeholder={intl.formatMessage(messages.confirmPassword)}
      />
      {state === 'mismatch' && (
        <p className={styles.warning} role='alert'>
          Пароли не совпадают
        </p>
      )}
      {state === 'error' && (
        <p className={styles.warning} role='alert'>
          Не удалось изменить пароль. Проверьте пароль или{' '}
          <a href='/auth/recovery'>запросите новую ссылку</a>.
        </p>
      )}
      <Button fullWidth type='submit' disabled={state === 'pending'}>
        Сохранить пароль
      </Button>
    </form>
  )
}
