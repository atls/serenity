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

export function destinations() {
  const site = process.env.SERENITY_SITE_URL || 'http://localhost:3000/'
  const accounts =
    process.env.SERENITY_ACCOUNTS_URL || process.env.BASE_URL || 'http://localhost:3002/'
  const cabinet =
    process.env.SERENITY_CABINET_URL ||
    (process.env.NODE_ENV === 'production' ? '' : 'http://localhost:3003/')
  return { site, accounts, cabinet }
}

export function flowQuery(query: Query, urls = destinations()) {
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
