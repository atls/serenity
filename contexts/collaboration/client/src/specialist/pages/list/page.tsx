'use client'

import { useContext }    from 'react'
import React             from 'react'

import { AccessContext } from '@collaboration/client/access'

import { Filters }       from './fragments/filters/fragment.js'
import { Results }       from './fragments/results/fragment.js'
import { useFilters }    from '../../../hook/hook.js'

export function SpecialistsPage() {
  const loginUrl = useContext(AccessContext)?.loginUrl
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
