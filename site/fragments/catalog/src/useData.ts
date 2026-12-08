import type { Category } from './catalog.interfaces.js'
import gql          from 'graphql-tag'

import { useQuery } from '@apollo/client/react/index.js'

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
  const { data } = useQuery<{ categoryGroups?: { rows: Category[] } }>(query)

  return data && data.categoryGroups ? data.categoryGroups.rows : []
}
