import type { GetServerSideProps } from 'next'

import { origin }                  from '@identity/client/account/origin'
import { logoutDestination }       from '@identity/kratos/session'

export const getServerSideProps: GetServerSideProps = async ({ req, res }) => {
  res.setHeader('Cache-Control', 'private, no-store')
  const site = origin(process.env, 'SERENITY_SITE_URL')
  const accounts = origin(process.env, 'SERENITY_ACCOUNTS_URL')
  if (
    req.method !== 'POST' ||
    !req.headers.origin ||
    ![site, accounts].includes(req.headers.origin)
  )
    return { notFound: true }
  try {
    const destination = req.headers.cookie
      ? await logoutDestination(req.headers.cookie, accounts, site)
      : new URL('/', site).href
    return { redirect: { destination, statusCode: 303 } }
  } catch {
    res.statusCode = 503
    return { props: {} }
  }
}

export { LogoutError as default } from '@identity/client/account/layout'
