import type { Environment } from '@identity/client/account/origin'

import { cabinetRoutes }    from '@cabinet/client/navigation'
import { origin }           from '@identity/client/account/origin'

export function destinations(env: Environment) {
  const site = origin(env, 'SERENITY_SITE_URL')
  const accounts = origin(env, 'SERENITY_ACCOUNTS_URL')
  const cabinet = env.SERENITY_CABINET_URL ? origin(env, 'SERENITY_CABINET_URL') : null
  return {
    site,
    accounts,
    cabinet,
    hits: env.SERENITY_HITS_URL ? origin(env, 'SERENITY_HITS_URL') : null,
    logout: new URL('/logout', accounts).href,
    settings: new URL('/settings', accounts).href,
  }
}

export function accessUrl(
  links: ReturnType<typeof destinations>,
  route: 'login' | 'registration',
  current: string
) {
  const page = new URL(current, links.site)
  const target = new URL(route, links.accounts)
  const allowed = page.origin === links.site && !page.username && !page.password
  target.searchParams.set('return_to', allowed ? page.href : new URL('/', links.site).href)
  return target.href
}

export function navigation(links: ReturnType<typeof destinations>, current: string) {
  return {
    loginUrl: accessUrl(links, 'login', current),
    registrationUrl: accessUrl(links, 'registration', current),
    logoutUrl: links.logout,
    settingsUrl: links.settings,
    ...cabinetRoutes(links.cabinet),
  }
}
