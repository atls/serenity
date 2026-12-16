import type { TypedDocumentNode } from '@apollo/client'

import type { Category }          from '../catalog.interfaces.js'

import { useQuery }               from '@apollo/client/react'
import { gql }                    from 'graphql-tag'

export const query: TypedDocumentNode<{ categoryGroups?: { rows: Array<Category> } }> = gql`
  query CatalogCategories {
    categoryGroups {
      rows {
        id
        name
        children {
          id
          name
        }
      }
    }
  }
`

export const useData = () => {
  const { data } = useQuery(query)

  return data?.categoryGroups?.rows ?? []
}
