import { useQuery }           from '@apollo/client/react'

import { CategoriesDocument } from '@serenity/api/serenity/public'

export function useCategories() {
  const { data } = useQuery(CategoriesDocument)
  return data?.categories.rows ?? []
}
