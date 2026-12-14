import { useIntl }        from 'react-intl'
import React              from 'react'

import { ProjectsDetail } from './ProjectsDetail.js'

const ProjectsDetailFragment = (
  data: Omit<React.ComponentProps<typeof ProjectsDetail>, 'intl'>
) => {
  const intl = useIntl()

  return <ProjectsDetail intl={intl} {...data} />
}

export default ProjectsDetailFragment
