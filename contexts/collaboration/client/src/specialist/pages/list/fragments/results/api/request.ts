import { SearchSpecialistsDocument } from '@serenity/api/serenity/public'

export function search(query: string, category: string) {
  return {
    query: SearchSpecialistsDocument,
    variables: { query, filters: category ? { specialisationId: category } : null },
  }
}
