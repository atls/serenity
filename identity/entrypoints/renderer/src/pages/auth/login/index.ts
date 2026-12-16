import type { GetServerSideProps }  from 'next'
import type { IncomingHttpHeaders } from 'node:http'

import LoginPage                    from '@identity/client/account/login'

import { resolveReturnTo }          from '../../../providers/return-to.js'

const getQueryValue = (value?: Array<string> | string) => {
  if (Array.isArray(value)) {
    return value[0]
  }

  return value
}

const getHeaderValue = (headers: IncomingHttpHeaders, name: string) => {
  const value = headers[name]

  if (Array.isArray(value)) {
    return value[0]
  }

  return value
}

const resolveDefaultReturnTo = (headers: IncomingHttpHeaders) => {
  const host =
    getHeaderValue(headers, 'x-forwarded-host') ||
    getHeaderValue(headers, 'host') ||
    'localhost:3002'
  const protocol = getHeaderValue(headers, 'x-forwarded-proto') || 'http'
  const hostname = host.split(':')[0]

  if (hostname === 'localhost' || hostname.endsWith('.localhost')) {
    return 'http://localhost:3000/'
  }

  if (hostname === '127.0.0.1') {
    return 'http://127.0.0.1:3000/'
  }

  if (hostname.startsWith('accounts.')) {
    return `${protocol}://${host.replace(/^accounts\./, '')}/`
  }

  return `${protocol}://${host}/`
}

const resolveDestination = (
  query: Record<string, Array<string> | string>,
  headers: IncomingHttpHeaders
) => {
  const returnToValue = getQueryValue(query.return_to)
  const continueValue = getQueryValue(query.continue)
  const siteUrl = process.env.SERENITY_SITE_URL || resolveDefaultReturnTo(headers)
  const accountsUrl = process.env.SERENITY_ACCOUNTS_URL || siteUrl
  return resolveReturnTo(returnToValue || continueValue, siteUrl, accountsUrl)
}

const hasSession = async (cookie: string) => {
  const whoamiUrl = new URL(
    '/sessions/whoami',
    process.env.KRATOS_PUBLIC_URL || 'http://kratos:4433'
  ).toString()

  try {
    const response = await fetch(whoamiUrl, {
      headers: {
        accept: 'application/json',
        cookie,
      },
      signal: AbortSignal.timeout(5000),
      redirect: 'error',
    })

    return response.ok
  } catch {
    return false
  }
}

export const getServerSideProps: GetServerSideProps = async ({ req, query }) => {
  const refresh = getQueryValue((query as Record<string, Array<string> | string>).refresh)

  if (refresh === 'true') {
    return { props: {} }
  }

  const { cookie } = req.headers

  if (!cookie) {
    return { props: {} }
  }

  if (!(await hasSession(cookie))) {
    return { props: {} }
  }

  return {
    redirect: {
      destination: resolveDestination(query as Record<string, Array<string> | string>, req.headers),
      permanent: false,
    },
  }
}

export default LoginPage
