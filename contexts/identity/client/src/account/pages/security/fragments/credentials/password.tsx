import type { ReactNode }  from 'react'
import type { IntlShape }  from 'react-intl'

import { useFlow }         from '@atls/next-identity-integration'
import { useFlowNode }     from '@atls/next-identity-integration'
import { useKratosClient } from '@atls/next-identity-integration'
import { useState }        from 'react'
import React               from 'react'

import { Button }          from '@serenity/ui/button'
import { Input }           from '@serenity/ui/input'
import { Link }            from '@serenity/ui/link'
import { Paragraph }       from '@serenity/ui/text'
import { Title }           from '@serenity/ui/text'

import { AccessForm }      from '../../../../widgets/access/index.js'
import { heading }         from '../../../../widgets/access/index.js'
import { notice }          from '../../../../widgets/access/index.js'
import { refreshLocation } from './refresh.js'
import messages            from '../../locales/messages.js'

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
      <Paragraph className={notice} role='status'>
        {intl.formatMessage(messages.saved)}{' '}
        <Link href='/signin'>{intl.formatMessage(messages.login)}</Link>
      </Paragraph>
    )
  return (
    <AccessForm
      pending={state === 'pending'}
      onSubmit={(form) => {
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
      <Title level={2} className={heading}>
        {intl.formatMessage(messages.password)}
      </Title>
      <Paragraph className={notice}>{intl.formatMessage(messages.intro)}</Paragraph>
      <Input
        type='password'
        name='password'
        autoComplete='new-password'
        required
        placeholder={intl.formatMessage(messages.password)}
      />
      <Input
        type='password'
        name='confirmation'
        autoComplete='new-password'
        required
        placeholder={intl.formatMessage(messages.confirmPassword)}
      />
      {state === 'mismatch' && (
        <Paragraph className={notice} role='alert'>
          {intl.formatMessage(messages.mismatch)}
        </Paragraph>
      )}
      {state === 'error' && (
        <Paragraph className={notice} role='alert'>
          {intl.formatMessage(messages.error, {
            recovery: (chunks: Array<ReactNode>) => <Link href='/auth/recovery'>{chunks}</Link>,
          })}
        </Paragraph>
      )}
      <Button fullWidth type='submit' disabled={state === 'pending'}>
        {intl.formatMessage(messages.savePassword)}
      </Button>
    </AccessForm>
  )
}
