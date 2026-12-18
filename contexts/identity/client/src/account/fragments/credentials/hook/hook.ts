import { useSyncExternalStore } from 'react'

import { media }                from '@serenity/theme/tokens'
function subscribe(update: () => void) {
  const query = window.matchMedia(media.mobile)
  query.addEventListener('change', update)
  return () => {
    query.removeEventListener('change', update)
  }
}
const compact = () => window.matchMedia(media.mobile).matches
const server = () => false

export function useCompact() {
  return useSyncExternalStore(subscribe, compact, server)
}
