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
  const response = await frontend()
    .toSession({ cookie }, request)
    .catch(() => null)
  if (response?.status === 401) return null
  const session: { active?: unknown; identity?: { id?: unknown } } | null = response?.data ?? null
  if (session?.active === false) return null
  const id = session?.identity?.id
  if (session?.active === true && typeof id === 'string' && id.length > 0 && id === id.trim())
    return id
  throw new Error('Session verification unavailable')
}

export async function logoutDestination(cookie: string, accounts: string, site: string) {
  const flow = await frontend().createBrowserLogoutFlow(
    { cookie, returnTo: new URL('/', site).href },
    request
  )
  if (flow.status === 401) return new URL('/', site).href
  const url = URL.parse(flow.data.logout_url)
  if (
    url?.origin !== accounts ||
    url.username ||
    url.password ||
    url.pathname !== '/self-service/logout' ||
    !flow.data.logout_token ||
    url.searchParams.get('token') !== flow.data.logout_token
  )
    throw new Error('Invalid logout flow')
  return url.href
}
