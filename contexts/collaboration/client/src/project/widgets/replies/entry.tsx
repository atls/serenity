import type { ProjectRepliesQuery } from '@serenity/api/serenity/public'

import type { Reply }               from './model/reply.js'

import { useQuery }                 from '@apollo/client/react'
import { useUser }                  from '@atls/react-user'
import { useState }                 from 'react'
import { useIntl }                  from 'react-intl'
import React                        from 'react'

import { ProjectRepliesDocument }   from '@serenity/api/serenity/public'

import { ProjectReply }             from './view.js'
import { useReplies }               from './hook/hook.js'

interface Props {
  incoming?: Array<Reply>
  onUpdate?: () => void
  loginUrl?: string
  registrationUrl?: string
  id: string
  status?: string
  ownerName?: { firstName?: string; lastName?: string }
}

const Replies = ({
  id,
  status = '',
  ownerName = {},
  incoming,
  onUpdate,
  loginUrl,
  registrationUrl,
  me,
}: Props & { me?: ProjectRepliesQuery['me'] }) => {
  const intl = useIntl()
  const [activeFilter, setActiveFilter] = useState('')
  const { replies: dataReplies, ...data } = useReplies(id, incoming ?? me?.replies, onUpdate)
  const filteredReplies = activeFilter
    ? dataReplies.filter((reply) => reply.status === activeFilter)
    : dataReplies

  const onFilterReplies = (filterName: string) => {
    setActiveFilter(filterName)
  }

  return (
    <ProjectReply
      intl={intl}
      activeFilter={activeFilter}
      isOwner={incoming !== undefined}
      profile={me?.profile ?? undefined}
      status={status}
      replies={filteredReplies}
      ownerName={ownerName}
      registrationUrl={registrationUrl}
      loginUrl={loginUrl}
      onFilterReplies={onFilterReplies}
      {...data}
    />
  )
}

export const ProjectReplies = (props: Props) => {
  const { id, incoming } = props
  const user: unknown = useUser()
  const enabled = typeof user === 'string' && user.length > 0
  const { data: response } = useQuery(ProjectRepliesDocument, {
    skip: !enabled || incoming !== undefined,
    fetchPolicy: 'no-cache',
    variables: { projectId: id },
  })
  const me = enabled && response?.me?.id === user ? response.me : null
  if (enabled && !incoming && !me) return null
  return (
    <Replies
      key={`${id}:${enabled ? user : 'guest'}:${incoming !== undefined ? 'incoming' : 'own'}`}
      {...props}
      me={me}
    />
  )
}
