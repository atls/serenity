'use client'

import type { ComponentProps }                  from 'react'

import React                                    from 'react'

import { Track }                                from './track.js'
import { ProjectsDetailPage as ProjectsDetail } from './view.js'
import { useDataProjects }                      from './hook/hook.js'

const ProjectsDetailPage = ({
  id,
  navigation,
  hitsOrigin,
}: Pick<ComponentProps<typeof ProjectsDetail>, 'navigation'> & {
  hitsOrigin: string | null
} & { id: string }) => {
  const project = useDataProjects(id)

  return (
    <>
      <ProjectsDetail navigation={navigation} project={project} id={id} />
      <Track id={id} origin={hitsOrigin} />
    </>
  )
}

export default ProjectsDetailPage
