import type { ComponentProps }                  from 'react'

import { useRouter }                            from 'next/router.js'
import React                                    from 'react'

import { Metadata }                             from './metadata.js'
import { Track }                                from './track.js'
import { ProjectsDetailPage as ProjectsDetail } from './view.js'
import { useDataProjects }                      from './hook/hook.js'

const ProjectsDetailPage = ({
  navigation,
  hitsOrigin,
}: Pick<ComponentProps<typeof ProjectsDetail>, 'navigation'> & { hitsOrigin: string | null }) => {
  const router = useRouter()
  const param = router.query.id
  const id = (Array.isArray(param) ? param[0] : param) ?? null
  const project = useDataProjects(id)
  const onOpenSpecialist = (specialistId: string) => {
    router.push({ pathname: '/specialists/[id]', query: { id: specialistId } }).catch(reportError)
  }

  return (
    <>
      <Metadata label={project.name} />
      <ProjectsDetail
        navigation={navigation}
        project={project}
        id={id ?? ''}
        onOpenSpecialist={onOpenSpecialist}
      />
      <Track id={id} origin={hitsOrigin} />
    </>
  )
}

export default ProjectsDetailPage
