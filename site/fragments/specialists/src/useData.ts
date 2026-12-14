import type { TypedDocumentNode } from '@apollo/client'

import type { Specialist }        from './specialist.interfaces.js'

import { useQuery }               from '@apollo/client/react'
import { gql }                    from 'graphql-tag'

export const query: TypedDocumentNode<{ search?: { specialists?: { rows: Array<Specialist> } } }> =
  gql`
    query SearchSpecialists($filters: SearchSpecialistsFilter, $query: String!) {
      search {
        specialists(filters: $filters, query: $query) {
          rows {
            id
            specialisation {
              main {
                name
              }
              additional {
                name
              }
            }
            description
            interaction {
              formOfWork
              name
            }
            profile {
              photo {
                url
              }
              personalInformation {
                firstName
                lastName
              }
            }
            portfolio {
              name
              images {
                id
                url
              }
            }
            rating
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
            specialisationId: searchCategory,
          }
        : null,
    },
  })

  return data?.search?.specialists?.rows || []
}
