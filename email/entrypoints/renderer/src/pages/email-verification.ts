import type { GetServerSidePropsContext } from 'next'

export { default } from '@email/email-verification-template'

export function getServerSideProps({ query }: GetServerSidePropsContext) {
  // The mailer uses qs; the custom renderer can also pass its parsed object.
  const nested: unknown = query.email
  const token =
    nested && typeof nested === 'object' && 'verificationToken' in nested
      ? nested.verificationToken
      : query['email[verificationToken]']
  if (typeof token !== 'string' || !token) return { notFound: true }
  const { webVersionUrl } = query
  return {
    props: {
      url: {
        query: {
          email: { verificationToken: token },
          ...(typeof webVersionUrl === 'string' && { webVersionUrl }),
        },
      },
    },
  }
}
