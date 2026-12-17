import { RecoveryFlow }     from '@atls/next-identity-integration/page-router'
import { useIntl }          from 'react-intl'
import React                from 'react'

import { Condition }        from '@ui/condition'

import { AccountLayout }    from '../../layout.js'
import { RecoveryComplete } from './fragments/confirmation/view.js'
import { Metadata }         from './metadata.js'
import Form                 from './fragments/form/fragment.js'

type Props = { step: 'complete'; siteUrl: string } | { step?: 'form'; siteUrl?: never }

export default function RecoveryPage(props: Props) {
  const intl = useIntl()
  const { step = 'form', siteUrl } = props
  return (
    <>
      <Metadata />
      <AccountLayout back={step === 'form' ? '/auth/login' : undefined}>
        <Condition match={step === 'form'}>
          <RecoveryFlow>
            <Form />
          </RecoveryFlow>
        </Condition>

        <Condition match={step === 'complete'}>
          <RecoveryComplete intl={intl} siteUrl={siteUrl} />
        </Condition>
      </AccountLayout>
    </>
  )
}
