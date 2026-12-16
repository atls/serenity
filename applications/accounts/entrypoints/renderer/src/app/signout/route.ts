import { destinations }    from '../return-to.js'
import { resolveReturnTo } from '../return-to.js'

const resolveLogoutUrl = async (kratosBaseUrl: string, cookie: string) => {
  const flowResponse = await fetch(
    new URL('/self-service/logout/browser', kratosBaseUrl).toString(),
    {
      headers: {
        accept: 'application/json',
        cookie,
      },
      signal: AbortSignal.timeout(5000),
      redirect: 'error',
    }
  )

  if (flowResponse.status === 401) return null
  if (!flowResponse.ok) throw new Error('Logout unavailable')

  const flow: unknown = await flowResponse.json()
  if (
    !flow ||
    typeof flow !== 'object' ||
    !('logout_url' in flow) ||
    typeof flow.logout_url !== 'string' ||
    !flow.logout_url
  ) {
    throw new Error('Missing logout URL')
  }

  const resolved = new URL(flow.logout_url)
  if (!resolved.pathname.endsWith('/self-service/logout')) throw new Error('Invalid logout URL')
  const target = new URL('/self-service/logout', kratosBaseUrl)
  target.search = resolved.search
  return target.href
}

export async function GET(request: Request) {
  const { site, accounts, cabinet } = destinations(request.headers)
  const params = new URL(request.url).searchParams
  const requested = params.getAll(params.has('return_to') ? 'return_to' : 'continue')
  const destination = resolveReturnTo(
    requested.length === 1 ? requested[0] : undefined,
    site,
    accounts,
    cabinet
  )
  const headers = new Headers({ Location: destination, 'Cache-Control': 'no-store' })
  const cookie = request.headers.get('cookie')
  if (cookie) {
    try {
      const logoutUrl = await resolveLogoutUrl(
        process.env.KRATOS_PUBLIC_URL || 'http://kratos:4433',
        cookie
      )
      if (logoutUrl) {
        const response = await fetch(logoutUrl, {
          headers: { cookie },
          cache: 'no-store',
          signal: AbortSignal.timeout(5000),
          redirect: 'manual',
        })
        if (!response.ok && response.status !== 303 && response.status !== 302)
          throw new Error('Logout failed')
        for (const value of response.headers.getSetCookie()) headers.append('Set-Cookie', value)
      }
    } catch {
      return new Response(null, { status: 502, headers: { 'Cache-Control': 'no-store' } })
    }
  }
  return new Response(null, { status: 303, headers })
}
