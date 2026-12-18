import { useQuery } from '@apollo/client/react'

import { search }   from '../api/request.js'

export const useResults = (searchQuery: string, searchCategory: string) => {
  const { query, variables } = search(searchQuery, searchCategory)
  const { data, loading, error, refetch } = useQuery(query, { variables, errorPolicy: 'all' })

  return {
    items: data?.search.specialists.rows ?? [],
    loading,
    error,
    retry: () => {
      refetch().catch(() => undefined)
    },
  }
}
