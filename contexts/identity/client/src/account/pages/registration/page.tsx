import { RegistrationFlow }     from '@atls/next-identity-integration/page-router'
import { useFlow }              from '@atls/next-identity-integration'
import { useRouter }            from 'next/router.js'
import { useEffect }            from 'react'
import React                    from 'react'

import { Signature }            from '@serenity/ui/brand'
import { ForwardArrowLeftIcon } from '@ui/icons'
import { Box }                  from '@ui/layout'
import { Column }               from '@ui/layout'
import { Layout }               from '@ui/layout'
import { Row }                  from '@ui/layout'
import { Link }                 from '@ui/link'

import SignUp                   from './fragments/credentials/fragment.js'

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

export const Registration = () => (
  <RegistrationFlow shouldRedirect={false} passEmail={false}>
    <RegistrationFallback />
    <Box bg='account' minHeight='100vh'>
      <Column>
        <Layout flexBasis={12} />
        <Layout flexGrow={1} alignItems='center'>
          <Row>
            <Layout flexBasis={[32, 44, 44]} />
            <Layout>
              <Link href='/auth/login'>
                <ForwardArrowLeftIcon color='brand' width={18} height={18} />
              </Link>
            </Layout>
          </Row>
        </Layout>
        <Layout justifyContent='center'>
          <Signature />
        </Layout>
        <Layout flexGrow={2} />
        <Layout justifyContent='center'>
          <SignUp />
        </Layout>
        <Layout flexGrow={3} />
      </Column>
    </Box>
  </RegistrationFlow>
)
