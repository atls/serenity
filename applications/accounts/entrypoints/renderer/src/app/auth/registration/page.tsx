import type { PageProps }   from '../../redirect.js'

import { redirect }         from 'next/navigation'

import { RegistrationPage } from '@identity/client/account/registration'
import { metadata }         from '@identity/client/account/registration'

import { checkedQuery }     from '../../redirect.js'
import { location }         from '../../redirect.js'

export { metadata }

export default async function Registration({ searchParams }: PageProps) {
  const { params } = await checkedQuery('/auth/registration', await searchParams)
  const flow = params.get('flow')
  if (!flow) {
    params.delete('flow')
    params.delete('refresh')
    redirect(location('/kratos/self-service/registration/browser', params))
  }
  return <RegistrationPage key={flow} />
}
