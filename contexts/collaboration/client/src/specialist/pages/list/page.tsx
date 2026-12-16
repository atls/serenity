'use client'

import React                 from 'react'

import { Filters }           from './fragments/filters/fragment.js'
import { Results }           from './fragments/results/fragment.js'
import { useQueryParameter } from '../../../useQueryParameter.js'

export function SpecialistsPage() {
  const [query, search] = useQueryParameter('q')
  const [specialisation, select] = useQueryParameter('catId')

  return (
    <Results query={query} activeCategory={specialisation} onSearch={search}>
      <Filters active={specialisation} onSelect={select} />
    </Results>
  )
}
