import { useRouter } from 'next/navigation.js'

export function useSpecialistSearch() {
  const router = useRouter()
  const open = (key: 'catId' | 'q', value: string) => {
    const params = new URLSearchParams()
    if (value) params.set(key, value)
    router.push(value ? `/specialists?${params}` : '/specialists')
  }
  return {
    selectCategory: (id: string) => {
      open('catId', id)
    },
    submitQuery: (text: string) => {
      open('q', text)
    },
  }
}
