import { useQuery } from '@apollo/client/react'

import { request }  from '../api/request.js'
import { select }   from '../api/request.js'

export function useSpecialist(id: string) {
  const { query, variables } = request(id)
  const { data } = useQuery(query, { variables })
  return select(data, id)
}
