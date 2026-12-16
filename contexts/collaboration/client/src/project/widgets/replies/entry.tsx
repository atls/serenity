import type { ProjectRepliesQuery } from '@serenity/api/serenity/public'

import { useQuery }                 from '@apollo/client/react'
import { useUser }                  from '@atls/react-user'
import { useCallback }              from 'react'
import { useContext }               from 'react'
import { useState }                 from 'react'
import { useIntl }                  from 'react-intl'
import React                        from 'react'

import { ProjectRepliesDocument }   from '@serenity/api/serenity/public'

import { ReplyAccess }              from './access.js'
import { ProjectReply }             from './view.js'
import { useReplies }               from './model/useReplies.js'

interface Props {
  id: string
  status?: string
  ownerName?: { firstName?: string; lastName?: string }
}

const Replies = ({
  id,
  status = '',
  ownerName = {},
  me,
}: Props & { me?: ProjectRepliesQuery['me'] }) => {
  const intl = useIntl()
  const [activeFilter, setActiveFilter] = useState('')
  const { replies: dataReplies, ...data } = useReplies(id, me?.replies)
  const filteredReplies = activeFilter
    ? dataReplies.filter((reply) => reply.status === activeFilter)
    : dataReplies

  const access = useContext(ReplyAccess)

  const onOpenSpecialist = useCallback((specialistId: string) => {
    window.location.href = `/specialists/${encodeURIComponent(specialistId)}`
  }, [])

  const onFilterReplies = (filterName: string) => {
    setActiveFilter(filterName)
  }

  return (
    <ProjectReply
      intl={intl}
      activeFilter={activeFilter}
      profile={me?.profile ?? undefined}
      status={status}
      replies={filteredReplies}
      ownerName={ownerName}
      onRegistration={access?.onRegistration}
      onLogin={access?.onLogin}
      onOpenSpecialist={onOpenSpecialist}
      onFilterReplies={onFilterReplies}
      {...data}
    />
  )
}

export const ProjectReplies = (props: Props) => {
  const { id } = props
  const user: unknown = useUser()
  const enabled = typeof user === 'string' && user.length > 0
  const { data: response } = useQuery(ProjectRepliesDocument, {
    skip: !enabled,
    variables: { projectId: id },
  })
  const me = enabled && response?.me?.id === user ? response.me : null
  return <Replies key={`${id}:${me && enabled ? user : 'guest'}`} {...props} me={me} />
}
