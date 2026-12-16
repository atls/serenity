import { useRouter } from 'next/router.js'

export function useSpecialistSearch() {
  const router = useRouter()
  const pathname = '/specialists'

  return {
    selectCategory: (id: string) => {
      router.push({ pathname, query: id ? { catId: id } : {} })
    },
    submitQuery: (text: string) => {
      router.push({ pathname, query: text ? { q: text } : {} })
    },
  }
}
