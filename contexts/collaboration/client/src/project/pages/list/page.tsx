'use client'

import React                 from 'react'

import { Filters }           from './fragments/filters/fragment.js'
import { Results }           from './fragments/results/fragment.js'
import { useQueryParameter } from '../../../useQueryParameter.js'

export function ProjectsPage() {
  const [query, search] = useQueryParameter('q')
  const [category, select] = useQueryParameter('catId')

  return (
    <Results query={query} activeCategory={category} onSearch={search}>
      <Filters active={category} onSelect={select} />
    </Results>
  )
}
