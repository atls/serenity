import type { Environment } from '@identity/client/account/origin'

import { origin }           from '@identity/client/account/origin'

export const resolveReturnTo = (
  requested: string | undefined,
  siteUrl: string,
  accountsUrl: string
): string => {
  if (!requested) return siteUrl

  try {
    const target = new URL(requested, accountsUrl)
    const siteOrigin = new URL(siteUrl).origin
    const accountsOrigin = new URL(accountsUrl).origin
    if (
      (target.protocol === 'https:' || target.protocol === 'http:') &&
      !target.username &&
      !target.password &&
      (target.origin === siteOrigin || target.origin === accountsOrigin)
    ) {
      return target.href
    }
  } catch {
    return siteUrl
  }

  return siteUrl
}

type Query = Record<string, Array<string> | string | undefined>
export const first = (value: Query[string]) => (Array.isArray(value) ? value[0] : value)

export function destination(query: Query, env: Environment) {
  return resolveReturnTo(
    first(query.return_to),
    new URL('/', origin(env, 'SERENITY_SITE_URL')).href,
    origin(env, 'SERENITY_ACCOUNTS_URL')
  )
}

export function flowDestination(flow: { return_to?: string }, fallback: string, env: Environment) {
  if (!flow.return_to) return fallback
  return destination({ return_to: flow.return_to }, env)
}
