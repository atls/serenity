import React            from 'react'

import { ProjectShort } from './ProjectShort.js'

const ProjectShortFragment = (data: React.ComponentProps<typeof ProjectShort>) => (
  <ProjectShort {...data} />
)

export default ProjectShortFragment
