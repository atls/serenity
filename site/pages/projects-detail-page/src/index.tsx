import type { ComponentProps }                  from 'react'

import { useRouter }                            from 'next/router.js'
import React                                    from 'react'

import { ProjectsDetailPage as ProjectsDetail } from './ProjectsDetailPage.js'
import { Seo }                                  from './Seo.js'
import { Track }                                from './Track.js'
import { useDataProjects }                      from './useData.js'

const ProjectsDetailPage = ({
  navigation,
}: Pick<ComponentProps<typeof ProjectsDetail>, 'navigation'>) => {
  const router = useRouter()
  const param = router.query.id
  const id = (Array.isArray(param) ? param[0] : param) ?? null
  const project = useDataProjects(id)
  const onOpenSpecialist = (specialistId: string) => {
    router.push({ pathname: '/specialists/[id]', query: { id: specialistId } }).catch(reportError)
  }

  return (
    <>
      <Seo />
      <ProjectsDetail
        navigation={navigation}
        project={project}
        id={id ?? ''}
        onOpenSpecialist={onOpenSpecialist}
      />
      <Track id={id} />
    </>
  )
}

export default ProjectsDetailPage
