export const resolveReturnTo = (
  requested: string | undefined,
  siteUrl: string,
  accountsUrl: string,
  cabinetUrl = process.env.SERENITY_CABINET_URL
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
      (target.origin === siteOrigin ||
        target.origin === accountsOrigin ||
        (cabinetUrl && target.origin === new URL(cabinetUrl).origin))
    ) {
      return target.href
    }
  } catch {
    return siteUrl
  }

  return siteUrl
}

export type Query = Record<string, Array<string> | string | undefined>

const composeSite = 'serenity.local.atls.tech'
const composeAccounts = `accounts.${composeSite}`

function localDestinations(request: Pick<Headers, 'get'>, base?: string) {
  const host = (request.get('x-forwarded-host') || request.get('host'))?.toLowerCase()
  if (
    host === composeAccounts ||
    host === `${composeAccounts}:443` ||
    host === `${composeAccounts}:80`
  ) {
    const protocol = request.get('x-forwarded-proto') === 'http' ? 'http' : 'https'
    return { site: `${protocol}://${composeSite}/`, accounts: `${protocol}://${composeAccounts}/` }
  }
  if (base) {
    const url = new URL(base)
    if (
      url.hostname === composeAccounts &&
      (url.protocol === 'http:' || url.protocol === 'https:')
    ) {
      return { site: `${url.protocol}//${composeSite}/`, accounts: url.href }
    }
  }
  const loopback = host === '127.0.0.1' || host === '127.0.0.1:3002'
  const hostname = loopback ? '127.0.0.1' : 'localhost'
  return { site: `http://${hostname}:3000/`, accounts: base || `http://${hostname}:3002/` }
}

export function destinations(
  request: Pick<Headers, 'get'>,
  env: Record<string, string | undefined> = process.env
) {
  const local = localDestinations(request, env.BASE_URL)
  const site = env.SERENITY_SITE_URL || local.site
  const accounts = env.SERENITY_ACCOUNTS_URL || local.accounts
  const cabinet =
    env.SERENITY_CABINET_URL || (env.NODE_ENV === 'production' ? '' : 'http://localhost:3003/')
  return { site, accounts, cabinet }
}

export function flowQuery(query: Query, urls: ReturnType<typeof destinations>) {
  const params = new URLSearchParams()
  for (const [key, value] of Object.entries(query)) {
    if (key === 'return_to' || key === 'continue' || value === undefined) continue
    for (const item of Array.isArray(value) ? value : [value]) params.append(key, item)
  }
  const requested = query.return_to ?? query.continue
  if (requested !== undefined) {
    const destination =
      typeof requested === 'string'
        ? resolveReturnTo(requested, urls.site, urls.accounts, urls.cabinet)
        : urls.site
    params.set('return_to', destination)
  }
  return params
}
