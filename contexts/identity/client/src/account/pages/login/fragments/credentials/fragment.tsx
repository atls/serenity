import { FlowNode }      from '@atls/next-identity-integration'
import { FlowSubmit }    from '@atls/next-identity-integration'
import { useFlow }       from '@atls/next-identity-integration'
import { useIntl }       from 'react-intl'
import React             from 'react'

import { Button }        from '@serenity/ui/button'
import { Input }         from '@serenity/ui/input'
import { Link }          from '@serenity/ui/link'
import { Paragraph }     from '@serenity/ui/text'
import { secondaryLink } from '@serenity/ui/button'

import { AccessForm }    from '../../../../widgets/access/index.js'
import { AccessHeading } from '../../../../widgets/access/index.js'
import { notice }        from '../../../../widgets/access/index.js'
import messages          from '../../locales/messages.js'

export function LoginFragment({ back, registration }: { back: string; registration: string }) {
  const intl = useIntl()
  const { flow } = useFlow()
  const invalid = flow?.ui.messages?.some((message) => message.type === 'error')
  return (
    <>
      <AccessHeading back={back}>{intl.formatMessage(messages.signin)}</AccessHeading>
      <FlowSubmit>
        {({ onSubmit, submitting }) => (
          <AccessForm
            pending={submitting}
            onSubmit={() => {
              onSubmit({ method: 'password' })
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
            {invalid && (
              <Paragraph className={notice} role='alert'>
                {intl.formatMessage(messages.invalid)}
              </Paragraph>
            )}
            <Link href='/auth/recovery'>{intl.formatMessage(messages.restore)}</Link>
            <Button fullWidth disabled={submitting} type='submit'>
              {intl.formatMessage(messages.signin)}
            </Button>
            <Link className={secondaryLink} href={registration}>
              {intl.formatMessage(messages.signup)}
            </Link>
          </AccessForm>
        )}
      </FlowSubmit>
    </>
  )
}
