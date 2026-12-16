import { useFlow }        from '@atls/next-identity-integration'
import { useSubmit }      from '@atls/next-identity-integration'
import { useIntl }        from 'react-intl'
import React              from 'react'

import { Button }         from '@serenity/ui/button'
import { Link }           from '@serenity/ui/link'
import { Paragraph }      from '@serenity/ui/text'

import { AccessForm }     from '../../../../widgets/access/index.js'
import { AccessHeading }  from '../../../../widgets/access/index.js'
import { EmailField }     from '../../../../widgets/access/index.js'
import { notice }         from '../../../../widgets/access/index.js'
import { accessMessages } from '../../../../widgets/access/index.js'
import { messages }       from '../../locales/messages.js'

export function VerificationFragment() {
  const intl = useIntl()
  const { flow, loading } = useFlow()
  const { onSubmit, submitting } = useSubmit()
  const verified = flow?.state === 'passed_challenge'
  const error = flow?.ui.messages?.some((message) => message.type === 'error')
  const sent = flow?.state === 'sent_email'
  return (
    <>
      <AccessHeading>
        {verified
          ? intl.formatMessage(accessMessages.verified)
          : intl.formatMessage(messages.prompt)}
      </AccessHeading>
      {loading && (
        <Paragraph className={notice} role='status'>
          {intl.formatMessage(messages.checking)}
        </Paragraph>
      )}
      {verified && (
        <Paragraph className={notice} role='status'>
          {intl.formatMessage(messages.confirmed)}{' '}
          <Link href='/profile/settings'>{intl.formatMessage(messages.settings)}</Link>
        </Paragraph>
      )}
      {!loading && !verified && (
        <AccessForm
          pending={submitting}
          onSubmit={() => {
            if (flow) onSubmit({ method: 'link' })
          }}
        >
          {error && (
            <Paragraph className={notice} role='alert'>
              {intl.formatMessage(accessMessages.invalidLink)}
            </Paragraph>
          )}
          <Paragraph className={notice} role={sent ? 'status' : undefined}>
            {intl.formatMessage(sent ? messages.sent : messages.newAddress)}
          </Paragraph>
          <EmailField name='email' label={intl.formatMessage(messages.email)} />
          <Button fullWidth type='submit' disabled={!flow || submitting}>
            {intl.formatMessage(messages.resend)}
          </Button>
          <Link href='/profile/settings'>{intl.formatMessage(messages.back)}</Link>
        </AccessForm>
      )}
    </>
  )
}
