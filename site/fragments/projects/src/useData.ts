import type { TypedDocumentNode } from '@apollo/client'

import type { ProjectRow }        from './Projects.js'

import { useQuery }               from '@apollo/client/react'
import { gql }                    from 'graphql-tag'

export const query: TypedDocumentNode<{ search?: { projects?: { rows: Array<ProjectRow> } } }> =
  gql`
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
  const { data } = useQuery(query, {
    variables: {
      query: searchQuery,
      filters: searchCategory
        ? {
            categoryId: searchCategory,
          }
        : null,
    },
  })

  return data?.search?.projects?.rows || []
}
