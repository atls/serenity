import type { ProjectRepliesQuery } from '@serenity/api/serenity/public'

import { useQuery }                 from '@apollo/client/react'
import { useUser }                  from '@atls/react-user'
import { useCallback }              from 'react'
import { useState }                 from 'react'
import { useIntl }                  from 'react-intl'
import React                        from 'react'

import { ProjectRepliesDocument }   from '@serenity/api/serenity/public'

import { ProjectReply }             from './view.js'
import { useReplies }               from './model/useReplies.js'

const TRAEFIK_LOCAL_PORTS = ['18880', '18443']

const resolveLocalAuthBaseUrl = () => {
  if (typeof window === 'undefined') {
    return null
  }

  const { hostname, port, protocol } = window.location

  if (hostname === '127.0.0.1') {
    return 'http://127.0.0.1:3002'
  }

  if (hostname === 'localhost') {
    const authProtocol = protocol === 'https:' ? 'https' : 'http'
    const authPort = TRAEFIK_LOCAL_PORTS.includes(port) ? `:${port}` : ':3002'

    return `${authProtocol}://localhost${authPort}`
  }

  if (hostname.endsWith('.localhost')) {
    const authProtocol = protocol === 'https:' ? 'https' : 'http'
    const authPort = port ? `:${port}` : ''

    return `${authProtocol}://accounts.localhost${authPort}`
  }

  return null
}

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

  let endpoint: string | null = null

  if (typeof window !== 'undefined') {
    endpoint = window.location.hostname
  }

  const localAuthBaseUrl = resolveLocalAuthBaseUrl()

  const authBaseUrl = localAuthBaseUrl || `https://accounts.${endpoint}`

  const onRegistration = useCallback(() => {
    window.location.href = `${authBaseUrl}/signup?continue=${encodeURIComponent(window.location.href)}`
  }, [authBaseUrl])

  const onLogin = useCallback(() => {
    window.location.href = `${authBaseUrl}/signin?continue=${encodeURIComponent(window.location.href)}`
  }, [authBaseUrl])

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
      onRegistration={onRegistration}
      onLogin={onLogin}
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
  const me = enabled ? response?.me : null
  return <Replies key={`${id}:${me && enabled ? user : 'guest'}`} {...props} me={me} />
}
