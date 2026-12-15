import { useIntl }                  from 'react-intl'
import React                        from 'react'

import { useSearchFilters }         from '@site/filters-fragment'

import { ProjectsPage as Projects } from './ProjectsPage.js'
import { Seo }                      from './Seo.js'

const ProjectsPage = () => {
  const intl = useIntl()
  const filters = useSearchFilters()

  return (
    <>
      <Seo />
      <Projects intl={intl} {...filters} />
    </>
  )
}

export default ProjectsPage
