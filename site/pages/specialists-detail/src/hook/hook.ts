import { useQuery } from '@apollo/client/react'

import { query }    from '../api/query.js'
export function useData(id: string) {
  const { data } = useQuery(query, { variables: { filters: { id: [id] } } })
  return data?.specialists?.rows.find((row) => row.id === id) ?? {}
}
