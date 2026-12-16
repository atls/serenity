import type { ComponentProps } from 'react'

import { createIntl }          from 'react-intl/server'

import { Proposals }           from './fragments/proposals/fragment.js'

export function IncomingPage(props: Omit<ComponentProps<typeof Proposals>, 'intl'>) {
  const intl = createIntl({ locale: 'ru', defaultLocale: 'ru' })
  return <Proposals {...props} intl={intl} />
}
