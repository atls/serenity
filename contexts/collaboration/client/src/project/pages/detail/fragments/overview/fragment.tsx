'use client'

import type { ProjectsQuery } from '@serenity/api/serenity/public'

import { useQuery }           from '@apollo/client/react'

import { ProjectsDocument }   from '@serenity/api/serenity/public'
import { Box }                from '@ui/layout'
import { Column }             from '@ui/layout'
import { Layout }             from '@ui/layout'

import { ProjectReplies }     from '../../../../widgets/replies/index.js'
import { Track }              from './track.js'
import Customer               from '../customer/fragment.js'
import Description            from '../description/fragment.js'

export function Overview({
  project: initial,
}: {
  project: ProjectsQuery['projects']['rows'][number]
}) {
  const { data } = useQuery(ProjectsDocument, { variables: { filters: { id: [initial.id] } } })
  const project = data?.projects.rows.find((row) => row.id === initial.id) ?? initial
  const { id, owner, address, description, publicationDate, ...details } = project
  return (
    <>
      <Layout justifyContent='center'>
        <Layout maxWidth={1200} px={[20, 20, 40]} pt={40} boxSizing='border-box' width='100%'>
          <Box flexDirection={['column', 'row']} width='100%'>
            <Layout flexGrow={1} overflow='hidden'>
              <Description
                {...details}
                address={{ formatted: address.formatted ?? undefined }}
                description={description ?? undefined}
                publicationDate={publicationDate ?? undefined}
              />
            </Layout>
            <Layout flexBasis={[0, 20, 40]} flexShrink={0} />
            <Layout flexBasis={['auto', 200, 256]} flexShrink={0}>
              <Column>
                <Layout flexBasis={120} />
                <Customer {...owner} />
                <Layout flexBasis={[20, 0]} />
              </Column>
            </Layout>
          </Box>
        </Layout>
      </Layout>
      <Column>
        <Layout flexBasis={[0, 50]} />
        <ProjectReplies
          key={id}
          id={id}
          status={project.status}
          ownerName={owner.profile.personalInformation}
        />
      </Column>
      <Track id={id} />
    </>
  )
}
