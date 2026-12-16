import { useSubmit }       from '@atls/next-identity-integration'
import { useFlow }         from '@atls/next-identity-integration'
import { useIntl }         from 'react-intl'
import React               from 'react'

import { Button }          from '@serenity/ui/button'
import { Paragraph }       from '@serenity/ui/text'

import { AccessHeading }   from '../../../../widgets/access/index.js'
import { AccessForm }      from '../../../../widgets/access/index.js'
import { EmailField }      from '../../../../widgets/access/index.js'
import { accessMessages }  from '../../../../widgets/access/index.js'
import { notice }          from '../../../../widgets/access/index.js'
import { recoveryMessage } from './notice.js'
import messages            from '../../locales/messages.js'

export function RecoveryFragment() {
  const intl = useIntl()
  const { flow } = useFlow()
  const { submitting, onSubmit } = useSubmit()
  const state = recoveryMessage(flow?.ui.messages ?? [])
  return (
    <>
      <AccessHeading back='/auth/login'>{intl.formatMessage(messages.resetPassword)}</AccessHeading>
      <AccessForm
        pending={submitting}
        onSubmit={() => {
          if (flow) onSubmit({ method: 'link' })
        }}
      >
        {state && (
          <Paragraph className={notice} role={state === 'sent' ? 'status' : 'alert'}>
            {state === 'invalid'
              ? intl.formatMessage(accessMessages.invalidLink)
              : intl.formatMessage(messages[state])}
          </Paragraph>
        )}
        <EmailField name='email' label={intl.formatMessage(messages.email)} />
        <Button fullWidth type='submit' disabled={!flow || submitting}>
          {intl.formatMessage(messages.sendMail)}
        </Button>
      </AccessForm>
    </>
  )
}
