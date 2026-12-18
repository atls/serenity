import { SearchProjectsDocument } from '@serenity/api/serenity/public'

export function search(query: string, category: string) {
  return {
    query: SearchProjectsDocument,
    variables: { query, filters: category ? { categoryId: category } : null },
  }
}
