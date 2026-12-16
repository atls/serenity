import { useRouter }                            from 'next/router.js'
import React                                    from 'react'

import { ProjectsDetailPage as ProjectsDetail } from './ProjectsDetailPage.js'
import { Seo }                                  from './Seo.js'
import { Track }                                from './Track.js'
import { useDataProjects }                      from './hook/hook.js'

const ProjectsDetailPage = () => {
  const router = useRouter()
  const param = router.query.id
  const id = (Array.isArray(param) ? param[0] : param) ?? null
  const project = useDataProjects(id)

  return (
    <>
      <Seo />
      <ProjectsDetail project={project} id={id} />
      <Track id={id} />
    </>
  )
}

export default ProjectsDetailPage
