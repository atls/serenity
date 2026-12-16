type Environment = Readonly<Record<string, string | undefined>>

function origin(env: Environment, key: string) {
  const url = URL.parse(env[key] ?? '')
  if (
    !url ||
    !['https:', 'http:'].includes(url.protocol) ||
    url.username ||
    url.password ||
    url.pathname !== '/' ||
    url.search ||
    url.hash
  ) {
    throw new Error(`Invalid or missing ${key}`)
  }
  return url.origin
}

export function destinations(env: Environment) {
  const site = origin(env, 'SERENITY_SITE_URL')
  const accounts = origin(env, 'SERENITY_ACCOUNTS_URL')
  const cabinet = env.SERENITY_CABINET_URL ? origin(env, 'SERENITY_CABINET_URL') : null
  const logout = new URL('/signout', accounts)
  logout.searchParams.set('continue', new URL('/', site).href)
  return {
    site,
    accounts,
    cabinet,
    logout: logout.href,
    settings: new URL('/profile/settings', accounts).href,
  }
}

export function accessUrl(
  links: ReturnType<typeof destinations>,
  route: 'signin' | 'signup',
  current: string
) {
  const page = new URL(current)
  const target = new URL(route, links.accounts)
  const allowed = page.origin === links.site && !page.username && !page.password
  target.searchParams.set('continue', allowed ? page.href : new URL('/', links.site).href)
  return target.href
}
