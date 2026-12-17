'use client'

import type { PropsWithChildren } from 'react'

import { OryLocales }             from '@ory/elements-react'
import { IntlProvider }           from 'react-intl'
import React                      from 'react'

export function Locale({
  children,
  locale,
}: PropsWithChildren<{ locale: keyof typeof OryLocales }>) {
  return (
    <IntlProvider locale={locale} defaultLocale='ru' messages={OryLocales[locale]}>
      {children}
    </IntlProvider>
  )
}
