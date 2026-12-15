import { useRouter } from 'next/router.js'

const firstValue = (value?: Array<string> | string) =>
  (Array.isArray(value) ? value[0] : value) ?? ''

export const useSearchFilters = () => {
  const router = useRouter()
  const { q, catId, ...rest } = router.query
  const activeCategory = firstValue(catId)
  const searchQuery = firstValue(q)

  const update = (text: string, category: string) => {
    const query = { ...rest, ...(text && { q: text }), ...(category && { catId: category }) }
    router.replace({ pathname: router.pathname, query }, undefined, {
      shallow: true,
      scroll: false,
    })
  }

  return {
    activeCategory,
    searchQuery,
    selectCategory: (id: string) => {
      update(searchQuery, id)
    },
    onSearch: (text: string) => {
      update(text, activeCategory)
    },
  }
}
