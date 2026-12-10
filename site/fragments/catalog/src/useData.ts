import type { Category } from './catalog.interfaces.js'

import { useQuery }      from '@apollo/client/react/index.js'
import { gql }           from 'graphql-tag'

export const query = gql`
  query Categorys {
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
  const { data } = useQuery<{ categoryGroups?: { rows: Array<Category> } }>(query)

  return data?.categoryGroups?.rows ?? []
}
