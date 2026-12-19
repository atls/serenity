import { useRouter } from 'next/navigation.js'

export function useSpecialistSearch() {
  const router = useRouter()
  return (q: string) => {
    router.push(q ? `/specialists?${new URLSearchParams({ q })}` : '/specialists')
  }
}
