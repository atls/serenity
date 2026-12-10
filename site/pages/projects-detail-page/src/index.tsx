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
  const user = useUser()
  const param = router.query.id
  const id = (Array.isArray(param) ? param[0] : param) ?? null
  const project = useDataProjects(id)
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const replies = user ? useDataReplies(id) : {}

  return (
    <>
      <Seo />
      <ProjectsDetail project={project} id={id} replies={replies} />
      <Track id={id} />
    </>
  )
}

export default ProjectsDetailPage
