import { FlowNode }         from '@atls/next-identity-integration'
import { FlowNodeMessages } from '@atls/next-identity-integration'
import { useFlow }          from '@atls/next-identity-integration'
import { useSubmit }        from '@atls/next-identity-integration'
import { useEffect }        from 'react'
import { useState }         from 'react'
import { useIntl }          from 'react-intl'

import { Button }           from '@serenity/ui/button'
import { Input }            from '@serenity/ui/input'
import { Paragraph }        from '@serenity/ui/text'

import { RoleChoice }       from '../../../../features/role/index.js'
import { AccessForm }       from '../../../../widgets/access/index.js'
import { AccessHeading }    from '../../../../widgets/access/index.js'
import { EmailField }       from '../../../../widgets/access/index.js'
import { useRoleChoice }    from '../../../../features/role/index.js'
import { notice }           from '../../../../widgets/access/index.js'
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
      <AccessHeading back='/auth/login'>{intl.formatMessage(messages.signup)}</AccessHeading>
      <AccessForm
        noValidate
        pending={submitting}
        onSubmit={(form) => {
          if (!role.validate() || !flow) return
          const password = new FormData(form).get('password')
          const matches = Object.is(password, confirm)
          setMismatch(!matches)
          if (matches) onSubmit({ method: 'password' })
        }}
      >
        <RoleChoice {...role} />
        <EmailField name='traits.email' label={intl.formatMessage(messages.email)} />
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
            <>
              {notices.map((message) => (
                <Paragraph key={message.id} className={notice} role='alert'>
                  {message.text}
                </Paragraph>
              ))}
            </>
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
        {mismatch && (
          <Paragraph role='alert' className={notice}>
            {intl.formatMessage(messages.passwordsDoNotMatch)}
          </Paragraph>
        )}
        <Button fullWidth type='submit' disabled={!flow || submitting}>
          {intl.formatMessage(messages.createAccount)}
        </Button>
      </AccessForm>
    </>
  )
}
