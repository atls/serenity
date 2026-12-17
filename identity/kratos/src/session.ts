import { Configuration } from '@ory/kratos-client'
import { FrontendApi }   from '@ory/kratos-client'

const request = {
  timeout: 5000,
  maxRedirects: 0,
  validateStatus: (status: number) => status === 200 || status === 401,
}

function frontend() {
  const basePath = process.env.KRATOS_PUBLIC_URL
  if (!basePath) throw new Error('Missing KRATOS_PUBLIC_URL')
  return new FrontendApi(new Configuration({ basePath: basePath.replace(/\/$/u, '') }))
}

export async function resolveSessionUser(cookie?: string): Promise<string | null> {
  if (!cookie) return null
  try {
    const { status, data } = await frontend().toSession({ cookie }, request)
    if (status === 401 || data.active === false) return null
    const id = data.identity?.id
    if (data.active === true && typeof id === 'string' && id.trim()) return id
  } catch {
    // SDK exceptions can contain the request cookie. Never forward them to error reporting.
  }
  throw new Error('Session verification unavailable')
}

export async function endSession(cookie: string): Promise<Array<string>> {
  const api = frontend()
  const flow = await api.createBrowserLogoutFlow({ cookie }, request)
  if (flow.status === 401) return []
  if (!flow.data.logout_token) throw new Error('Logout token missing')
  const result = await api.updateLogoutFlow(
    { cookie, token: flow.data.logout_token },
    { ...request, validateStatus: (status) => [200, 204, 302, 303, 401].includes(status) }
  )
  const cookies = result.headers['set-cookie'] ?? []
  if (result.status !== 401 && !cookies.length) throw new Error('Logout did not clear the session')
  return cookies
}
