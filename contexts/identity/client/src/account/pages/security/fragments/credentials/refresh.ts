const record = (value: unknown): value is Record<string, unknown> =>
  value !== null && typeof value === 'object'

export function refreshLocation(error: unknown, origin: string, flow: string) {
  if (!record(error) || !record(error.response) || error.response.status !== 403) return undefined
  const body = error.response.data
  if (
    !record(body) ||
    !record(body.error) ||
    body.error.id !== 'session_refresh_required' ||
    typeof body.redirect_browser_to !== 'string'
  )
    return undefined
  const login = URL.parse(body.redirect_browser_to, origin)
  if (
    login?.origin !== origin ||
    login.username ||
    login.password ||
    login.pathname !== '/kratos/self-service/login/browser' ||
    login.searchParams.get('refresh') !== 'true'
  )
    return undefined
  const destination = login.searchParams.get('return_to')
  const settings = destination ? URL.parse(destination, origin) : null
  if (
    settings?.origin !== origin ||
    settings.username ||
    settings.password ||
    settings.pathname !== '/kratos/self-service/settings' ||
    settings.searchParams.get('flow') !== flow
  )
    return undefined
  settings.search = new URLSearchParams({ flow }).toString()
  settings.hash = ''
  login.search = new URLSearchParams({ refresh: 'true', return_to: settings.href }).toString()
  login.hash = ''
  return login.href
}
