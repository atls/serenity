import type { ViewProps } from './interfaces/view.js'

import { useUser }        from '@atls/react-user'
import React              from 'react'

import { Section }        from '@serenity/ui/layout'
import { Text }           from '@serenity/ui/text'
import { Condition }      from '@ui/condition'
import { heading }        from '@serenity/ui/layout'

import { Compose }        from './compose.js'
import { Conversation }   from './conversation.js'
import { Filters }        from './filters.js'
import { Invitation }     from './invitation.js'
import { Offer }          from './offer.js'
import { Selection }      from './selection.js'
import { problem }        from './styles.css.js'
import { call }           from './styles.css.js'
import messages           from './locales/messages.js'
export function ProjectReply(props: ViewProps) {
  const user: unknown = useUser()
  const {
    intl,
    profile,
    isOwner,
    status,
    statusFailed,
    replies = [],
    registrationUrl,
    loginUrl,
  } = props
  const published = status === 'published'
  if (!user) {
    if (!published || (!loginUrl && !registrationUrl)) return null
    return <Invitation registration={registrationUrl} login={loginUrl} />
  }
  const owner = isOwner === true
  const specialist = !owner && profile?.type === 'specialist'
  if (!owner && (!specialist || (!published && !replies.length))) return null
  return (
    <Section className={call} flexDirection='column'>
      <Text className={heading}>
        {intl.formatMessage(owner ? messages.responses : messages.yourResponse)}
        <Condition match={owner}>{` ${intl.formatNumber(replies.length)}`}</Condition>
      </Text>
      <Condition match={owner}>
        <Filters {...props} />
      </Condition>
      <Condition match={specialist && status === 'selected' && replies.at(0)?.status === 'chosen'}>
        <Offer {...props} />
      </Condition>
      <Condition match={specialist && published && replies.length === 0}>
        <Compose {...props} />
      </Condition>
      <Condition match={Boolean(statusFailed)}>
        <Text role='alert' className={problem}>
          {intl.formatMessage(messages.statusFailed)}
        </Text>
      </Condition>
      {replies.map((reply) => (
        <Conversation key={reply.id} {...props} reply={reply} />
      ))}
      <Selection {...props} />
    </Section>
  )
}
