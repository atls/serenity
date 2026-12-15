import { useQuery }               from '@apollo/client/react'

import { SearchProjectsDocument } from '@serenity/api/serenity/public'

export const useResults = (searchQuery: string, searchCategory: string) => {
  const { data } = useQuery(SearchProjectsDocument, {
    variables: {
      query: searchQuery,
      filters: searchCategory ? { categoryId: searchCategory } : null,
    },
  })

  return data?.search.projects.rows ?? []
}
