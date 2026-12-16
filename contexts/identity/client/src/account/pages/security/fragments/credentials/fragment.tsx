import { useFlow }        from '@atls/next-identity-integration'
import { useSubmit }      from '@atls/next-identity-integration'
import { useIntl }        from 'react-intl'

import { Button }         from '@serenity/ui/button'
import { Link }           from '@serenity/ui/link'
import { Paragraph }      from '@serenity/ui/text'

import { RoleChoice }     from '../../../../features/role/index.js'
import { AccessForm }     from '../../../../widgets/access/index.js'
import { AccessHeading }  from '../../../../widgets/access/index.js'
import { EmailField }     from '../../../../widgets/access/index.js'
import { PasswordForm }   from './password.js'
import { useRoleChoice }  from '../../../../features/role/index.js'
import { notice }         from '../../../../widgets/access/index.js'
import { accessMessages } from '../../../../widgets/access/index.js'
import messages           from '../../locales/messages.js'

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
      <AccessHeading back='/auth/login'>
        {intl.formatMessage(messages.profileSettings)}
      </AccessHeading>
      <AccessForm
        pending={submitting}
        onSubmit={() => {
          if (flow && role.validate()) onSubmit({ method: 'profile' })
        }}
      >
        <RoleChoice {...role} />
        {typeof address === 'string' && (
          <Paragraph role='status' className={notice}>
            {verified ? (
              intl.formatMessage(accessMessages.verified)
            ) : (
              <Link href='/auth/verification'>{intl.formatMessage(messages.verify)}</Link>
            )}
          </Paragraph>
        )}

        <EmailField name='traits.email' label={intl.formatMessage(messages.enterNewEmail)} />
        <Button fullWidth disabled={!flow || submitting} type='submit'>
          {intl.formatMessage(messages.save)}
        </Button>
      </AccessForm>
      <PasswordForm intl={intl} />
    </>
  )
}
