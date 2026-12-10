import type { GetServerSideProps } from 'next'

const getQueryValue = (value?: Array<string> | string) => {
  if (Array.isArray(value)) {
    return value[0]
  }

  return value
}

const resolveDestination = (query: Record<string, Array<string> | string | undefined>) => {
  const continueValue = getQueryValue(query.continue)
  const returnToValue = getQueryValue(query.return_to)
  const destination = returnToValue || continueValue || '/'

  try {
    const parsed = new URL(destination)

    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.toString()
    }
  } catch {
    if (destination.startsWith('/')) {
      return destination
    }
  }

  return '/'
}

const resolveLogoutUrl = async (kratosBaseUrl: string, cookie: string) => {
  const flowResponse = await fetch(
    new URL('/self-service/logout/browser', kratosBaseUrl).toString(),
    {
      headers: {
        accept: 'application/json',
        cookie,
      },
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
    const internal = new URL(kratosBaseUrl)

    resolved.protocol = internal.protocol
    resolved.host = internal.host

    return resolved.toString()
  } catch {
    return null
  }
}

export const getServerSideProps: GetServerSideProps = async ({ query, req }) => {
  const destination = resolveDestination(query)
  const { cookie } = req.headers

  if (cookie) {
    const kratosBaseUrl = process.env.KRATOS_PUBLIC_URL || 'http://kratos:4433'

    try {
      const logoutUrl = await resolveLogoutUrl(kratosBaseUrl, cookie)

      if (logoutUrl) {
        await fetch(logoutUrl, {
          headers: {
            cookie,
          },
        })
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
