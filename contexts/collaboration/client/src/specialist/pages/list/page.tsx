'use client'

import React                 from 'react'

import { Filters }           from './fragments/filters/fragment.js'
import { Results }           from './fragments/results/fragment.js'
import { useQueryParameter } from '../../../hook/hook.js'

export function SpecialistsPage({ loginUrl }: { loginUrl?: string }) {
  const [query, search] = useQueryParameter('q')
  const [specialisation, select] = useQueryParameter('catId')

  return (
    <Results loginUrl={loginUrl} query={query} activeCategory={specialisation} onSearch={search}>
      <Filters active={specialisation} onSelect={select} />
    </Results>
  )
}
