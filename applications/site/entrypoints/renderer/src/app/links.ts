export function links(env: Record<string, string | undefined> = process.env) {
  const local = env.NODE_ENV !== 'production'
  const origin = (value: string | undefined, port: number) => {
    if (!value && !local) throw new Error('Missing public application URL')
    const url = new URL(value || `http://localhost:${port}`)
    if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password)
      throw new Error('Invalid public application URL')
    return url.origin
  }
  const site = origin(env.SERENITY_SITE_URL, 3000)
  const accounts = origin(env.SERENITY_ACCOUNTS_URL, 3002)
  const cabinet = env.SERENITY_CABINET_URL || (local ? 'http://localhost:3003' : undefined)
  const logout = new URL('/signout', accounts)
  logout.searchParams.set('return_to', new URL('/', site).href)
  return {
    site,
    accounts,
    logout: logout.href,
    settings: cabinet
      ? new URL('/settings', origin(cabinet, 3003)).href
      : new URL('/profile/settings', accounts).href,
  }
}

export function authLink(
  nav: ReturnType<typeof links>,
  action: 'signin' | 'signup',
  current: string
) {
  const target = new URL(action, nav.accounts)
  const page = new URL(current)
  const allowed = page.origin === nav.site && !page.username && !page.password
  target.searchParams.set('return_to', allowed ? page.href : new URL('/', nav.site).href)
  return target.href
}
