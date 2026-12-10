import type { ProjectRow } from './Projects.js'

import { useQuery }        from '@apollo/client/react/index.js'
import { gql }             from 'graphql-tag'

export const query = gql`
  query SearchProjects($filters: SearchProjectsFilter, $query: String!) {
    search {
      projects(filters: $filters, query: $query) {
        rows {
          id
          name
          category {
            id
            name
          }
          description
          budget
          legalEntitiesOnly
          views
          replyCount
          publicationDate
        }
      }
    }
  }
`

export const useData = (searchQuery: string, searchCategory: string) => {
  const { data } = useQuery<{ search?: { projects?: { rows: ProjectRow[] } } }>(query, {
    variables: {
      query: searchQuery,
      filters: searchCategory
        ? {
            categoryId: searchCategory,
          }
        : null,
    },
  })

  return (data && data.search && data.search.projects && data.search.projects.rows) || []
}
