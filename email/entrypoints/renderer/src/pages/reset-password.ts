import type { GetServerSidePropsContext } from 'next'

export { default } from '@email/reset-password-template'

export function getServerSideProps({ query }: GetServerSidePropsContext) {
  const { resetToken, webVersionUrl } = query
  if (typeof resetToken !== 'string' || !resetToken) return { notFound: true }
  return {
    props: {
      url: { query: { resetToken, ...(typeof webVersionUrl === 'string' && { webVersionUrl }) } },
    },
  }
}
