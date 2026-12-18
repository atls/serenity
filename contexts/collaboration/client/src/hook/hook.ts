import { usePathname }     from 'next/navigation.js'
import { useRouter }       from 'next/navigation.js'
import { useSearchParams } from 'next/navigation.js'

export function useQueryParameter(key: string) {
  const pathname = usePathname()
  const params = useSearchParams()
  const router = useRouter()
  const replace = (value: string) => {
    const next = new URLSearchParams(params.toString())
    if (value) next.set(key, value)
    else next.delete(key)
    const query = next.toString()
    router.replace(`${pathname}${query ? `?${query}` : ''}${window.location.hash}`, {
      scroll: false,
    })
  }
  return [params.get(key) ?? '', replace] as const
}
