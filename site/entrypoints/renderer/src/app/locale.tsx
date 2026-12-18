'use client'

import type { ReactNode } from 'react'

import { IntlProvider }   from 'react-intl'
export function Locale({ children }: { children: ReactNode }) {
  return (
    <IntlProvider locale='ru' defaultLocale='ru'>
      {children}
    </IntlProvider>
  )
}
