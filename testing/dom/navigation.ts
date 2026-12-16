import type { TestContext } from 'node:test'

import { registerHooks }    from 'node:module'
import { after }            from 'node:test'

import { memoryRouter }     from 'next-router-mock'

const navigation = registerHooks({
  resolve(specifier, context, next) {
    if (specifier === 'next/navigation.js' || specifier === 'next/navigation') {
      return next('next-router-mock/navigation', { ...context, parentURL: import.meta.url })
    }
    return next(specifier, context)
  },
})
after(() => {
  navigation.deregister()
})

export function observeNavigation(t: TestContext, url: string, action: 'push' | 'replace') {
  memoryRouter.setCurrentUrl(url)
  const routes: Array<string> = []
  const event = `NEXT_ROUTER_MOCK:${action}` as const
  const record = (href: string) => {
    routes.push(href)
  }
  memoryRouter.events.on(event, record)
  t.after(() => {
    memoryRouter.events.off(event, record)
  })
  return routes
}
