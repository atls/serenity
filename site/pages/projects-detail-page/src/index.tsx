import { useUser }                              from '@atls/react-user'
import { useRouter }                            from 'next/router.js'
import React                                    from 'react'

import { ProjectsDetailPage as ProjectsDetail } from './ProjectsDetailPage.js'
import { Seo }                                  from './Seo.js'
import { Track }                                from './Track.js'
import { useDataProjects }                      from './useData.js'
import { useDataReplies }                       from './useData.js'

const ProjectsDetailPage = () => {
  const router = useRouter()
  const user: unknown = useUser()
  const param = router.query.id
  const id = (Array.isArray(param) ? param[0] : param) ?? null
  const project = useDataProjects(id)
  const replies = useDataReplies(id, typeof user === 'string' && user.length > 0)

  return (
    <>
      <Seo />
      <ProjectsDetail project={project} id={id} replies={replies} />
      <Track id={id} />
    </>
  )
}

export default ProjectsDetailPage
