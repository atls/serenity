import { useQuery } from '@apollo/client/react'

import { search }   from '../api/request.js'

export const useResults = (searchQuery: string, searchCategory: string) => {
  const { query, variables } = search(searchQuery, searchCategory)
  const { data } = useQuery(query, { variables })

  return data?.search.specialists.rows ?? []
}
