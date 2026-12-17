import { RegistrationFlow }     from '@atls/next-identity-integration/page-router'
import { useFlow }              from '@atls/next-identity-integration'
import { useRouter }            from 'next/router.js'
import { useEffect }            from 'react'
import { useIntl }              from 'react-intl'
import React                    from 'react'

import { Condition }            from '@ui/condition'

import { AccountLayout }        from '../../layout.js'
import { RegistrationComplete } from './fragments/confirmation/view.js'
import { Metadata }             from './metadata.js'
import Form                     from './fragments/form/fragment.js'
import Profile                  from './fragments/profile/fragment.js'

function RegistrationFallback() {
  const { isValid, flow } = useFlow()
  const router = useRouter()
  useEffect(() => {
    if (isValid && !flow?.return_to) {
      router.push('/profile/settings').catch((error: unknown) => {
        window.reportError(error)
      })
    }
  }, [isValid, flow, router])
  return null
}

type Props = { step: 'complete'; siteUrl: string } | { step?: 'form' | 'profile'; siteUrl?: never }

export default function RegistrationPage(props: Props) {
  const intl = useIntl()
  const { step = 'form', siteUrl } = props
  return (
    <>
      <Metadata />
      <AccountLayout back={step === 'form' ? '/auth/login' : undefined}>
        <Condition match={step === 'form'}>
          <RegistrationFlow shouldRedirect={false} passEmail={false}>
            <RegistrationFallback />
            <Form />
          </RegistrationFlow>
        </Condition>
        <Condition match={step === 'profile'}>
          <Profile />
        </Condition>
        <Condition match={step === 'complete'}>
          <RegistrationComplete intl={intl} siteUrl={siteUrl} />
        </Condition>
      </AccountLayout>
    </>
  )
}
