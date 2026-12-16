import { useQuery }                  from '@apollo/client/react'

import { CatalogCategoriesDocument } from '@serenity/api/serenity/public'

export function useCategoryGroups() {
  const { data } = useQuery(CatalogCategoriesDocument)
  return data?.categoryGroups.rows ?? []
}
