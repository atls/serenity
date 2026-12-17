import type { Environment } from '@serenity/api/origin'

import { origin }           from '@serenity/api/origin'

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
    first(query.return_to) || first(query.continue),
    new URL('/', origin(env, 'SERENITY_SITE_URL')).href,
    origin(env, 'SERENITY_ACCOUNTS_URL')
  )
}

export async function completion() {
  return {
    props: {
      step: 'complete',
      siteUrl: new URL('/', origin(process.env, 'SERENITY_SITE_URL')).href,
    },
  }
}
