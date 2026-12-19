'use client'

import { useEffect } from 'react'

export const Track = ({ id, origin }: { id: string | null; origin: string | null }) => {
  useEffect(() => {
    if (id && origin) {
      const script = document.createElement('script')
      const url = new URL(`/track/${Date.now()}.js`, origin)
      url.searchParams.set('resource', id)
      script.src = url.href
      document.head.appendChild(script)
      return () => {
        script.remove()
      }
    }
    return undefined
  }, [id, origin])

  return null
}
