import type { Environment } from '@serenity/config/origin'

import { origin }           from '@serenity/config/origin'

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
  const page = new URL(current)
  const target = new URL(route, links.accounts)
  const allowed = page.origin === links.site && !page.username && !page.password
  target.searchParams.set('return_to', allowed ? page.href : new URL('/', links.site).href)
  return target.href
}

export function navigation(links: ReturnType<typeof destinations>, current: string) {
  const { cabinet } = links
  const inCabinet = (path: string) => (cabinet ? new URL(path, cabinet).href : undefined)
  return {
    loginUrl: accessUrl(links, 'login', current),
    registrationUrl: accessUrl(links, 'registration', current),
    logoutUrl: links.logout,
    settingsUrl: links.settings,
    portfolioUrl: inCabinet('/portfolio'),
    projectsUrl: inCabinet('/projects'),
    newProjectUrl: inCabinet('/projects/new'),
    repliesUrl: inCabinet('/replies'),
  }
}
