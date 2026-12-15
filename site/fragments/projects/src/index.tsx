import { useIntl }  from 'react-intl'
import React        from 'react'

import { Projects } from './Projects.js'
import { useData }  from './useData.js'

const ProjectsFragment = ({
  activeCategory,
  query,
  onSearch,
}: {
  activeCategory: string
  query: string
  onSearch: (text: string) => void
}) => {
  const intl = useIntl()
  const data = useData(query, activeCategory)

  return <Projects intl={intl} projects={data} searchDefaultValue={query} onSearch={onSearch} />
}

export default ProjectsFragment
