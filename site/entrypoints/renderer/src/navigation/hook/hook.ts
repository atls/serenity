import type { destinations }    from '@site/renderer-entrypoint/navigation'

import { usePathname }          from 'next/navigation.js'
import { useSearchParams }      from 'next/navigation.js'
import { useSyncExternalStore } from 'react'

import { navigation }           from '@site/renderer-entrypoint/navigation'

function subscribe(update: () => void) {
  window.addEventListener('hashchange', update)
  return () => {
    window.removeEventListener('hashchange', update)
  }
}

export function useNavigation(links: ReturnType<typeof destinations>) {
  const pathname = usePathname()
  const query = useSearchParams().toString()
  const path = query ? `${pathname}?${query}` : pathname
  const current = useSyncExternalStore(
    subscribe,
    () => window.location.href,
    // The initial browser snapshot must match SSR, which never receives the fragment.
    () => new URL(path.split('#')[0], links.site).href
  )
  return navigation(links, current)
}
