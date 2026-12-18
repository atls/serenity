import { useSyncExternalStore } from 'react'

import { media }                from '@serenity/theme/tokens'
function subscribe(update: () => void) {
  if (typeof window.matchMedia !== 'function') return () => undefined
  const query = window.matchMedia(media.mobile)
  query.addEventListener('change', update)
  return () => {
    query.removeEventListener('change', update)
  }
}
const compact = () =>
  typeof window.matchMedia === 'function' && window.matchMedia(media.mobile).matches
const server = () => false

export function useCompact() {
  return useSyncExternalStore(subscribe, compact, server)
}
