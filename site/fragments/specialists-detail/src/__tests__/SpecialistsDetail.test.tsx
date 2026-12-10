import '@testing/fragment-dom'

import { it }                     from 'node:test'

import { IntlProvider }           from 'react-intl'
import { useIntl }                from 'react-intl'
import React                      from 'react'

import { ThemeProvider }          from '@ui/theme'
import { assertFragmentSnapshot } from '@testing/fragment-dom'
import { renderFragment }         from '@testing/fragment-dom'

import { SpecialistsDetail }      from '../SpecialistsDetail.js'

const TestComponent = () => {
  const intl = useIntl()

  return <SpecialistsDetail intl={intl} />
}

it('renders the Specialists detail', async (t) => {
  const fragment = renderFragment(
    t,
    <IntlProvider locale='ru' defaultLocale='ru' messages={{}}>
      <ThemeProvider>
        <TestComponent />
      </ThemeProvider>
    </IntlProvider>
  )

  await assertFragmentSnapshot(
    fragment,
    new URL('./SpecialistsDetail.snapshot.txt', import.meta.url)
  )
})
