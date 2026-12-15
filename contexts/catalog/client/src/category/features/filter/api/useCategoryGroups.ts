import type { TypedDocumentNode } from '@apollo/client'

import { useQuery }               from '@apollo/client/react'
import { gql }                    from 'graphql-tag'

interface Category {
  id: string
  name: string
}

export interface CategoryGroup extends Category {
  children: Array<Category>
}

export const query: TypedDocumentNode<{ categoryGroups?: { rows: Array<CategoryGroup> } }> = gql`
  query FilterCategories {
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

export const useCategoryGroups = () => {
  const { data } = useQuery(query)

  return data?.categoryGroups?.rows ?? []
}
