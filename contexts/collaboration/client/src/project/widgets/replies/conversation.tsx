import type { ViewProps }    from './interfaces/view.js'
import type { Reply }        from './model/reply.js'
import type { ReplyMessage } from './model/reply.js'

import React                 from 'react'

import { Input }             from '@serenity/ui/input'
import { Box }               from '@serenity/ui/layout'
import { Section }           from '@serenity/ui/layout'
import { Link }              from '@serenity/ui/link'
import { Portrait }          from '@serenity/ui/portrait'
import { Text }              from '@serenity/ui/text'
import { StarIcon }          from '@ui/icons'
import { caption }           from '@serenity/ui/layout'
import { identity }          from '@serenity/ui/layout'
import { panel }             from '@serenity/ui/layout'

import { Status }            from './status.js'
import { displayName }       from '../../../specialist/name.js'
import { entry }             from './styles.css.js'
import { problem }           from './styles.css.js'
import messages              from './locales/messages.js'

function Author({ member, author, first }: ReplyMessage & { first: boolean }) {
  const name = displayName({ interaction: member?.interaction, profile: author })
  const extra = member?.specialisation?.additional?.length
  return (
    <Box className={identity}>
      <Portrait size={first ? 56 : 32} name={name} url={author.photo?.url} />
      <Box flexDirection='column'>
        {member ? (
          <Link href={`/specialists/${encodeURIComponent(member.id)}`}>{name}</Link>
        ) : (
          <Text>{name}</Text>
        )}
        {first && member && (
          <Text className={caption}>
            {member.rating}
            <StarIcon width={16} height={16} />
            {member.specialisation?.main?.map((item) => item.name).join(', ')}
            {extra ? ` +${extra}` : null}
          </Text>
        )}
      </Box>
    </Box>
  )
}
type Props = Pick<
  ViewProps,
  | 'comments'
  | 'errors'
  | 'intl'
  | 'onChangeComment'
  | 'onChangeStatus'
  | 'onSaveComment'
  | 'profile'
  | 'status'
> & { reply: Reply }
export function Conversation({
  reply,
  profile,
  intl,
  errors,
  comments,
  status,
  onChangeStatus,
  onChangeComment,
  onSaveComment,
}: Props) {
  return (
    <Section className={panel} flexDirection='column'>
      {reply.discussion.messages.map((message, index) => (
        <Box key={message.id} className={entry} flexDirection='column'>
          <Author {...message} first={index === 0} />
          {profile?.type === 'owner' && index === 0 && (
            <Status
              reply={reply}
              author={message.author}
              status={status}
              intl={intl}
              onChangeStatus={onChangeStatus}
            />
          )}
          <Text>{message.content}</Text>
        </Box>
      ))}
      {errors?.message && (
        <Text className={problem} role='alert'>
          {errors.message}
        </Text>
      )}
      <Input
        value={comments?.[reply.id] ?? ''}
        placeholder={intl.formatMessage(messages.commentPlaceholder)}
        onChange={(event) => onChangeComment?.(event.currentTarget.value, reply.id)}
        onKeyDown={(event) => {
          if (event.key === 'Enter' && !event.nativeEvent.isComposing) {
            event.preventDefault()
            onSaveComment?.(reply.id).catch(window.reportError)
          }
        }}
      />
    </Section>
  )
}
