import { useQuery } from '@apollo/client/react'

import { search }   from './request.js'

export const useResults = (searchQuery: string, searchCategory: string) => {
  const { query, variables } = search(searchQuery, searchCategory)
  return useQuery(query, { variables })
}
