import { useQuery }                  from '@apollo/client/react'

import { SearchSpecialistsDocument } from '@serenity/api/serenity/public'

export const useResults = (searchQuery: string, searchCategory: string) => {
  const { data } = useQuery(SearchSpecialistsDocument, {
    variables: {
      query: searchQuery,
      filters: searchCategory ? { specialisationId: searchCategory } : null,
    },
  })

  return data?.search.specialists.rows ?? []
}
