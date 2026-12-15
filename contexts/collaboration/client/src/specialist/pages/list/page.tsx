import React                from 'react'

import { Listing }          from './fragments/listing/fragment.js'
import { useSearchFilters } from '../../../listing/features/filters/index.js'

export function SpecialistsPage() {
  const filters = useSearchFilters()

  return <Listing {...filters} />
}
