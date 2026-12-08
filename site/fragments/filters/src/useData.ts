import { gql } from 'graphql-tag'

import { useQuery } from '@apollo/client/react/index.js'

interface Category { id: string; name: string }
export interface CategoryGroup extends Category { children: Category[] }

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
  const { data } = useQuery<{ categoryGroups?: { rows: CategoryGroup[] } }>(query)

  return data && data.categoryGroups ? data.categoryGroups.rows : []
}
