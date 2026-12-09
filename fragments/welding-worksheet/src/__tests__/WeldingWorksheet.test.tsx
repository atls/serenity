import '@testing/fragment-dom'

import { it }                     from 'node:test'

import { IntlProvider }           from 'react-intl'
import { useIntl }                from 'react-intl'
import React                      from 'react'

import { ThemeProvider }          from '@ui/theme'
import { assertFragmentSnapshot } from '@testing/fragment-dom'
import { renderFragment }         from '@testing/fragment-dom'

import { WeldingWorksheet }       from '../WeldingWorksheet.js'

const TestComponent = () => {
  const intl = useIntl()

  return <WeldingWorksheet intl={intl} />
}

it('renders the Welding worksheet', async (t) => {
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
    new URL('./WeldingWorksheet.snapshot.txt', import.meta.url)
  )
})
