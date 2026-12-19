import type { PropsWithChildren } from 'react'

import { AppRouterContext }       from 'next/dist/shared/lib/app-router-context.shared-runtime.js'
import { PathnameContext }        from 'next/dist/shared/lib/hooks-client-context.shared-runtime.js'
import { SearchParamsContext }    from 'next/dist/shared/lib/hooks-client-context.shared-runtime.js'
import { useMemo }                from 'react'
import { useState }               from 'react'
import React                      from 'react'

export function Navigation({
  children,
  url,
  routes,
  refresh,
}: PropsWithChildren<{ url: string; routes: Array<string>; refresh?: () => void }>) {
  const [current, setCurrent] = useState(url)
  const address = useMemo(() => new URL(current, 'https://example.test'), [current])
  const router = useMemo(() => {
    const navigate = (href: string) => {
      routes.push(href)
      setCurrent(href)
    }
    const unused = () => undefined
    return {
      bfcacheId: 'test',
      push: navigate,
      replace: navigate,
      back: unused,
      forward: unused,
      prefetch: unused,
      refresh: refresh ?? unused,
    }
  }, [routes, refresh])
  return (
    <AppRouterContext.Provider value={router}>
      <PathnameContext.Provider value={address.pathname}>
        <SearchParamsContext.Provider value={address.searchParams}>
          {children}
        </SearchParamsContext.Provider>
      </PathnameContext.Provider>
    </AppRouterContext.Provider>
  )
}
