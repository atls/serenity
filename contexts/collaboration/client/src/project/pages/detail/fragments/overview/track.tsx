import { useEffect } from 'react'

const getHitsUrl = (id: string) => {
  const endpoint = window.location.hostname

  return `https://hits.${endpoint}/track/${Date.now()}.js?resource=${encodeURIComponent(id)}`
}

export const Track = ({ id }: { id: string }) => {
  useEffect(() => {
    const script = document.createElement('script')
    let active = true
    queueMicrotask(() => {
      if (!active) return
      script.src = getHitsUrl(id)
      document.head.appendChild(script)
    })
    return () => {
      active = false
      script.remove()
    }
  }, [id])

  return null
}
