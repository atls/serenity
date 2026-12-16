import type { PageProps }   from '../../redirect.js'

import { VerificationPage } from '@identity/client/account/verification'
import { metadata }         from '@identity/client/account/verification'

import { checkedQuery }     from '../../redirect.js'
export { metadata }
export default async function Verification({ searchParams }: PageProps) {
  const { params } = await checkedQuery('/auth/verification', await searchParams)
  return <VerificationPage key={params.toString()} />
}
