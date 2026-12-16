import { notFound }               from 'next/navigation'
import { cache }                  from 'react'

import { ProjectPage }            from '@collaboration/client/project/detail'
import { ProjectsDocument }       from '@serenity/api/serenity/public'
import { ProjectRepliesDocument } from '@serenity/api/serenity/public'
import { metadata as detail }     from '@collaboration/client/project/detail'

import { Storefront }             from '../../storefront.js'
import { storefront }             from '../../request.js'

type Params = { params: Promise<{ id: string }> }

const loadProject = cache(async (id: string) => {
  const { client, context, props, user } = await storefront()
  const { data } = await client.query({
    query: ProjectsDocument,
    variables: { filters: { id: [id] } },
    context,
  })
  if (!data) throw new Error('Empty project response')
  const project = data.projects.rows.find((row) => row.id === id)
  if (!project) notFound()
  return { project, props, client, user, context }
})

export async function generateMetadata({ params }: Params) {
  const { id } = await params
  const { project } = await loadProject(id)
  return detail(project.name)
}

export default async function Page({ params }: Params) {
  const { id } = await params
  const { project, props, client, user, context } = await loadProject(id)
  if (user)
    await client.query({ query: ProjectRepliesDocument, variables: { projectId: id }, context })
  return (
    <Storefront {...props()}>
      <ProjectPage project={project} />
    </Storefront>
  )
}
