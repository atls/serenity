import type { SpecialistsQuery } from '@serenity/api/serenity/public'

import { SpecialistsDocument }   from '@serenity/api/serenity/public'

export function request(id: string) {
  return { query: SpecialistsDocument, variables: { filters: { id: [id] } } }
}

export function select(data: SpecialistsQuery | undefined, id: string) {
  return data?.specialists.rows.find((item) => item.id === id)
}
