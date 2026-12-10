import React          from 'react'

import { LogoIcon }   from '@ui/icons'
import { Box }        from '@ui/layout'
import { Column }     from '@ui/layout'
import { Layout }     from '@ui/layout'

import SignupComplete from './registration-complete/index.js'

export const RegistrationCompletePage = ({
  accountUrl,
  siteUrl,
}: React.ComponentProps<typeof SignupComplete>) => (
  <Box bg='rgb(159, 159, 159)' height='100vh'>
    <Column>
      <Layout flexGrow={1} />
      <Layout justifyContent='center'>
        <LogoIcon height='60px' width='156px' />
      </Layout>
      <Layout flexGrow={2} />
      <Layout justifyContent='center'>
        <SignupComplete accountUrl={accountUrl} siteUrl={siteUrl} />
      </Layout>
      <Layout flexGrow={3} />
    </Column>
  </Box>
)
