import type { TypedDocumentNode } from '@apollo/client'

import { useQuery }               from '@apollo/client/react'
import { gql }                    from 'graphql-tag'

interface Category {
  id: string
  name: string
}

export const query: TypedDocumentNode<{ categories?: { rows: Array<Category> } }> = gql`
  query Categories {
    categories {
      rows {
        id
        name
      }
    }
  }
`

export const useCategories = () => {
  const { data } = useQuery(query)

  return data?.categories?.rows ?? []
}
