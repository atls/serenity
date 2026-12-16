'use client'

import type { ReactNode }       from 'react'

import { KratosClient }         from '@atls/next-identity-integration'
import { KratosClientProvider } from '@atls/next-identity-integration'
import { IntlProvider }         from 'react-intl'
import { useMemo }              from 'react'

export function Accounts({ children }: { children: ReactNode }) {
  const client = useMemo(
    () => ({
      kratosClient: new KratosClient({ basePath: '/kratos' }),
      returnToSettingsUrl: '/profile/settings',
    }),
    []
  )
  return (
    <KratosClientProvider value={client}>
      <IntlProvider locale='ru' defaultLocale='ru'>
        {children}
      </IntlProvider>
    </KratosClientProvider>
  )
}
