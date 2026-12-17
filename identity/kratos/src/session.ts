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

export async function resolveSession(cookie?: string) {
  if (!cookie) return null
  const response = await frontend()
    .toSession({ cookie }, request)
    .catch(() => null)
  if (response?.status === 401) return null
  const session: {
    active?: unknown
    identity?: {
      id?: unknown
      traits?: unknown
      verifiable_addresses?: Array<{ value?: string; verified?: unknown }>
    }
  } | null = response?.data ?? null
  if (session?.active === false) return null
  const identity = session?.identity
  if (session?.active !== true || !identity) throw new Error('Session verification unavailable')
  const { id, traits } = identity
  if (typeof id !== 'string' || id.length === 0 || id !== id.trim())
    throw new Error('Session verification unavailable')
  const address =
    traits && typeof traits === 'object' && 'email' in traits ? traits.email : undefined
  const verified =
    identity.verifiable_addresses?.some(
      (item) => item.value === address && item.verified === true
    ) ?? false
  return { id, email: typeof address === 'string' ? { address, verified } : null }
}

export async function resolveSessionUser(cookie?: string) {
  return (await resolveSession(cookie))?.id ?? null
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
