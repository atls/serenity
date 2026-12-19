import type { ProjectsQuery } from '@serenity/api/serenity/public'
import type { ReactNode }     from 'react'

import React                  from 'react'

import { Customer }           from './fragments/customer/view.js'
import { Layout }             from './fragments/layout.js'
import { Overview }           from './fragments/overview/fragment.js'
import { Track }              from './track.js'

interface Props {
  project: ProjectsQuery['projects']['rows'][number]
  hitsOrigin: string | null
  children: ReactNode
}

export function ProjectPage({ project, hitsOrigin, children }: Props) {
  return (
    <Layout customer={<Customer owner={project.owner} />}>
      <Overview project={project} />
      {children}
      <Track origin={hitsOrigin} id={project.id} />
    </Layout>
  )
}
