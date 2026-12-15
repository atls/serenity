import { useIntl }    from 'react-intl'
import React          from 'react'

import { Projects }   from './view.js'
import { useResults } from './api/useResults.js'

export const Results = ({
  activeCategory,
  query,
  onSearch,
}: {
  activeCategory: string
  query: string
  onSearch: (text: string) => void
}) => {
  const intl = useIntl()
  const data = useResults(query, activeCategory)

  return <Projects intl={intl} projects={data} searchDefaultValue={query} onSearch={onSearch} />
}
