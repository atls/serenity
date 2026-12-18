import type { Project }  from '../api/query.js'

import { useQuery }      from '@apollo/client/react'

import { queryProjects } from '../api/query.js'
export function useDataProjects(id: string): Project {
  const { data } = useQuery(queryProjects, { variables: { filters: { id: [id] } } })
  return data?.projects?.rows.find((row) => row.id === id) ?? {}
}
