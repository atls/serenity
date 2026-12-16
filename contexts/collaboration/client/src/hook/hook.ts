import { useRouter } from 'next/router.js'

export function useQueryParameter(key: string) {
  const router = useRouter()
  const { [key]: current, ...rest } = router.query
  const value = (Array.isArray(current) ? current[0] : current) ?? ''

  const replace = (next: string) => {
    const query = next ? { ...rest, [key]: next } : rest
    router.replace({ pathname: router.pathname, query }, undefined, {
      shallow: true,
      scroll: false,
    })
  }

  return [value, replace] as const
}
