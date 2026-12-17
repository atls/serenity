import type { destinations }    from '../links.js'

import { useSyncExternalStore } from 'react'

import { navigation }           from '../links.js'

function subscribe(update: () => void) {
  window.addEventListener('hashchange', update)
  return () => {
    window.removeEventListener('hashchange', update)
  }
}

export function useNavigation(links: ReturnType<typeof destinations>, path: string) {
  const current = useSyncExternalStore(
    subscribe,
    () => window.location.href,
    // The initial browser snapshot must match SSR, which never receives the fragment.
    () => new URL(path.split('#')[0], links.site).href
  )
  return navigation(links, current)
}
