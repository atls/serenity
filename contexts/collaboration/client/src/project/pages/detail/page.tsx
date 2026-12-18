'use client'

import { useQuery }         from '@apollo/client/react'
import { useIntl }          from 'react-intl'
import React                from 'react'

import { ProjectsDocument } from '@serenity/api/serenity/public'
import { Box }              from '@serenity/ui/layout'
import { Section }          from '@serenity/ui/layout'
import { columns }          from '@serenity/ui/layout'

import { ProjectReplies }   from '../../widgets/replies/index.js'
import { Customer }         from './fragments/customer/view.js'
import { Track }            from './track.js'
import { ProjectsDetail }   from './view.js'
export function ProjectPage({
  id,
  navigation,
  hitsOrigin,
}: {
  id: string
  navigation: { loginUrl: string; registrationUrl: string }
  hitsOrigin: string | null
}) {
  const { data } = useQuery(ProjectsDocument, { variables: { filters: { id: [id] } } })
  const intl = useIntl()
  const project = data?.projects.rows.find((item) => item.id === id)
  if (!project) return null
  return (
    <Section className={columns}>
      <Box flexDirection='column'>
        <ProjectsDetail intl={intl} project={project} />
        <ProjectReplies
          key={id}
          status={project.status}
          id={id}
          ownerName={project.owner.profile.personalInformation}
          registrationUrl={navigation.registrationUrl}
          loginUrl={navigation.loginUrl}
        />
      </Box>
      <Customer owner={project.owner} />
      <Track origin={hitsOrigin} id={id} />
    </Section>
  )
}
