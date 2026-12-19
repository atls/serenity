import { usePathname }     from 'next/navigation.js'
import { useRouter }       from 'next/navigation.js'
import { useSearchParams } from 'next/navigation.js'
import { useTransition }   from 'react'

export function useFilters() {
  const pathname = usePathname()
  const params = useSearchParams()
  const router = useRouter()
  const [loading, start] = useTransition()
  const replace = (values: Partial<Record<'catId' | 'q', string>>) => {
    const next = new URLSearchParams(params.toString())
    for (const [key, value] of Object.entries(values)) {
      if (value) next.set(key, value)
      else next.delete(key)
    }
    const query = next.toString()
    start(() => {
      router.replace(pathname + (query ? `?${query}` : '') + window.location.hash, {
        scroll: false,
      })
    })
  }
  return {
    loading,
    retry: () => {
      start(() => {
        router.refresh()
      })
    },
    query: params.get('q') ?? '',
    category: params.get('catId') ?? '',
    search: (q: string) => {
      replace({ q })
    },
    select: (catId: string) => {
      replace({ catId })
    },
    reset: () => {
      replace({ q: '', catId: '' })
    },
  }
}
