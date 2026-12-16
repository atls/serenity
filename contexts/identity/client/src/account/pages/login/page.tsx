import { LoginFlow }            from '@atls/next-identity-integration/page-router'
import React                    from 'react'

import { Signature }            from '@serenity/ui/brand'
import { ForwardArrowLeftIcon } from '@ui/icons'
import { Box }                  from '@ui/layout'
import { Column }               from '@ui/layout'
import { Layout }               from '@ui/layout'
import { Row }                  from '@ui/layout'

import SignIn                   from './fragments/credentials/fragment.js'

export const LoginPage = ({ onBack }: { onBack: () => void }) => (
  <LoginFlow returnToUrl='/profile/settings'>
    <Box bg='account' minHeight='100vh'>
      <Column>
        <Layout flexBasis={12} />
        <Layout flexGrow={1} alignItems='center'>
          <Row>
            <Layout flexBasis={[32, 44, 44]} />
            <Layout onClick={onBack}>
              <ForwardArrowLeftIcon
                color='brand'
                width={18}
                height={18}
                style={{ cursor: 'pointer' }}
              />
            </Layout>
          </Row>
        </Layout>
        <Layout justifyContent='center'>
          <Signature />
        </Layout>
        <Layout flexGrow={2} />
        <Layout justifyContent='center'>
          <SignIn />
        </Layout>
        <Layout flexGrow={3} />
      </Column>
    </Box>
  </LoginFlow>
)
