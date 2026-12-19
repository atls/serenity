import React          from 'react'

import { Filters }    from './fragments/filters/fragment.js'
import { Results }    from './fragments/results/fragment.js'
import { useFilters } from '../../../hook/hook.js'

export function SpecialistsPage({ loginUrl }: { loginUrl?: (path: string) => string }) {
  const { query, category, search, select, reset } = useFilters()

  return (
    <Results
      loginUrl={loginUrl}
      query={query}
      activeCategory={category}
      onSearch={search}
      onReset={reset}
    >
      <Filters active={category} onSelect={select} />
    </Results>
  )
}
