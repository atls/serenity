import type { ViewProps }    from './interfaces/view.js'

import { useUser }           from '@atls/react-user'
import React                 from 'react'

import { Section }           from '@serenity/ui/layout'
import { Text }              from '@serenity/ui/text'
import { Condition }         from '@ui/condition'
import { heading }           from '@serenity/ui/layout'
import ChooseSpecialistModal from '@fragments/choose-specialist-modal'

import { Compose }           from './compose.js'
import { Conversation }      from './conversation.js'
import { Filters }           from './filters.js'
import { Invitation }        from './invitation.js'
import { Offer }             from './offer.js'
import { call }              from './styles.css.js'
import messages              from './locales/messages.js'
export function ProjectReply(props: ViewProps) {
  const user: unknown = useUser()
  const {
    intl,
    profile,
    replies = [],
    registrationUrl,
    loginUrl,
    visible,
    replyChooseData,
    closeChooseSpecialist,
    onChooseSpecialist,
  } = props
  if (!user) return <Invitation registration={registrationUrl} login={loginUrl} />
  const owner = profile?.type === 'owner'
  const specialist = profile?.type === 'specialist'
  if (!owner && !specialist) return null
  return (
    <Section className={call} flexDirection='column'>
      <Text className={heading}>
        {intl.formatMessage(owner ? messages.responses : messages.yourResponse)}
        {owner && ` ${intl.formatNumber(replies.length)}`}
      </Text>
      <Condition match={owner}>
        <Filters {...props} />
      </Condition>
      <Condition match={specialist && replies.at(0)?.status === 'chosen'}>
        <Offer {...props} />
      </Condition>
      <Condition match={specialist && replies.length === 0}>
        <Compose {...props} />
      </Condition>
      {replies.map((reply) => (
        <Conversation key={reply.id} {...props} reply={reply} />
      ))}
      <ChooseSpecialistModal
        visible={visible}
        data={replyChooseData}
        onClose={closeChooseSpecialist}
        onSave={onChooseSpecialist}
      />
    </Section>
  )
}
