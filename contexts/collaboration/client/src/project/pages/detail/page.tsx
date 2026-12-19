'use client'

import React              from 'react'

import { ProjectReplies } from '../../widgets/replies/index.js'
import { Customer }       from './fragments/customer/view.js'
import { Layout }         from './fragments/layout.js'
import { Overview }       from './fragments/overview/fragment.js'
import { Track }          from './track.js'
import { useProject }     from './hook/hook.js'
export function ProjectPage({
  id,
  navigation,
  hitsOrigin,
}: {
  id: string
  navigation: { loginUrl: string; registrationUrl: string }
  hitsOrigin: string | null
}) {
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
        registrationUrl={navigation.registrationUrl}
        loginUrl={navigation.loginUrl}
      />

      <Track origin={hitsOrigin} id={id} />
    </Layout>
  )
}
