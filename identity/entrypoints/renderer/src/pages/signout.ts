import type { GetServerSideProps }           from 'next'

import { origin }                            from '@serenity/api/origin'

import { destination as resolveDestination } from '../providers/return-to.js'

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

  if (!flowResponse.ok) {
    return null
  }

  const flow: unknown = await flowResponse.json()
  if (
    !flow ||
    typeof flow !== 'object' ||
    !('logout_url' in flow) ||
    typeof flow.logout_url !== 'string' ||
    !flow.logout_url
  ) {
    return null
  }

  try {
    const resolved = new URL(flow.logout_url)
    if (!resolved.pathname.endsWith('/self-service/logout')) return null
    const target = new URL('/self-service/logout', kratosBaseUrl)
    target.search = resolved.search
    return target.href
  } catch {
    return null
  }
}

export const getServerSideProps: GetServerSideProps = async ({ query, req, res }) => {
  const destination = resolveDestination(query, process.env)
  const { cookie } = req.headers

  if (cookie) {
    const kratosBaseUrl = origin(process.env, 'KRATOS_PUBLIC_URL')

    try {
      const logoutUrl = await resolveLogoutUrl(kratosBaseUrl, cookie)

      if (logoutUrl) {
        const response = await fetch(logoutUrl, {
          headers: {
            cookie,
          },
          signal: AbortSignal.timeout(5000),
          redirect: 'manual',
        })
        if (response.ok || response.status === 303 || response.status === 302) {
          const cookies = response.headers.getSetCookie()
          if (cookies.length > 0) res.setHeader('Set-Cookie', cookies)
        }
      }
    } catch {
      return { redirect: { destination, permanent: false } }
    }
  }

  return {
    redirect: {
      destination,
      permanent: false,
    },
  }
}

export default () => null
