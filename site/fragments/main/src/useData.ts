import { useQuery } from '@apollo/client/react/index.js'
import { gql }      from 'graphql-tag'

interface Category {
  id: string
  name: string
}

export const query = gql`
  query Categories {
    categories {
      rows {
        id
        name
      }
    }
  }
`

export const useData = () => {
  const { data } = useQuery<{ categories?: { rows: Array<Category> } }>(query)

  return data?.categories?.rows ?? []
}
