import React          from 'react'

import { Signature }  from '@serenity/ui/brand'
import { Box }        from '@ui/layout'
import { Column }     from '@ui/layout'
import { Layout }     from '@ui/layout'

import SignupComplete from './fragments/confirmation/fragment.js'

export const RegistrationCompletePage = ({
  accountUrl,
  siteUrl,
}: React.ComponentProps<typeof SignupComplete>) => (
  <Box bg='account' minHeight='100vh'>
    <Column>
      <Layout flexGrow={1} />
      <Layout justifyContent='center'>
        <Signature />
      </Layout>
      <Layout flexGrow={2} />
      <Layout justifyContent='center'>
        <SignupComplete accountUrl={accountUrl} siteUrl={siteUrl} />
      </Layout>
      <Layout flexGrow={3} />
    </Column>
  </Box>
)
