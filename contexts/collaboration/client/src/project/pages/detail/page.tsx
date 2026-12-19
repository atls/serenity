import React              from 'react'

import { ProjectReplies } from '@collaboration/client/project/replies'

import { Customer }       from './fragments/customer/view.js'
import { Layout }         from './fragments/layout.js'
import { Overview }       from './fragments/overview/fragment.js'
import { Track }          from './track.js'
import { useProject }     from './hook/hook.js'
interface Props {
  id: string
  hitsOrigin: string | null
  loginUrl?: string
  registrationUrl?: string
}
export function ProjectPage({ id, hitsOrigin, loginUrl, registrationUrl }: Props) {
  const project = useProject(id)
  if (!project) return null
  return (
    <Layout customer={<Customer owner={project.owner} />}>
      <Overview project={project} />
      <ProjectReplies
        key={id}
        status={project.status}
        id={id}
        incoming={project.isOwner ? project.replies : undefined}
        ownerName={project.owner.profile?.personalInformation}
        registrationUrl={registrationUrl}
        loginUrl={loginUrl}
      />

      <Track origin={hitsOrigin} id={id} />
    </Layout>
  )
}
