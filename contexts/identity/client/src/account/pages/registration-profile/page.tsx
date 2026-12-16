import React         from 'react'

import { Signature } from '@serenity/ui/brand'
import { Box }       from '@ui/layout'
import { Column }    from '@ui/layout'
import { Layout }    from '@ui/layout'

import SignupProfile from './fragments/profile/fragment.js'

export const RegistrationPage = () => (
  <Box bg='account' minHeight='100vh'>
    <Column>
      <Layout flexGrow={1} />
      <Layout justifyContent='center'>
        <Signature />
      </Layout>
      <Layout flexGrow={2} />
      <Layout justifyContent='center'>
        <SignupProfile />
      </Layout>
      <Layout flexGrow={3} />
    </Column>
  </Box>
)
