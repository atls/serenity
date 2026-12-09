import { useQuery } from '@apollo/client/react/index.js'
import { gql }      from 'graphql-tag'

interface CategoryGroup {
  id: string
  name: string
  children: Array<{ id: string; name: string }>
}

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
  const { data } = useQuery<{ categoryGroups?: { rows: Array<CategoryGroup> } }>(query)

  return data?.categoryGroups?.rows ?? []
}
