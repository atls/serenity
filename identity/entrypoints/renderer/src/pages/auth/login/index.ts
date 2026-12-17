import type { GetServerSideProps } from 'next'

import { resolveSessionUser }      from '@identity/kratos/session'
import LoginPage                   from '@identity/client/login'

import { destination }             from '../../../providers/return-to.js'
import { first }                   from '../../../providers/return-to.js'

export const getServerSideProps: GetServerSideProps = async ({ req, query }) => {
  const back = destination(query, process.env)
  const { cookie } = req.headers
  if (first(query.refresh) === 'true' || !cookie || !(await resolveSessionUser(cookie)))
    return { props: { back } }

  return {
    redirect: {
      destination: back,
      permanent: false,
    },
  }
}

export default LoginPage
