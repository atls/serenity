import '@testing/fragment-dom'

import { it }                     from 'node:test'

import { IntlProvider }           from 'react-intl'
import { useIntl }                from 'react-intl'
import React                      from 'react'

import { ThemeProvider }          from '@ui/theme'
import { assertFragmentSnapshot } from '@testing/fragment-dom'
import { renderFragment }         from '@testing/fragment-dom'

import { FloorsWorksheet }        from '../FloorsWorksheet.js'

const ignoreChange = () => undefined

const TestComponent = () => {
  const intl = useIntl()

  return (
    <FloorsWorksheet
      intl={intl}
      onChangeFloorArea={ignoreChange}
      onChangeTypeOfFlooring={ignoreChange}
      onChangeFoundationPreparation={ignoreChange}
      onChangeAdditionalWork={ignoreChange}
    />
  )
}

it('renders the Floors worksheet', async (t) => {
  const fragment = renderFragment(
    t,
    <IntlProvider locale='ru' defaultLocale='ru' messages={{}}>
      <ThemeProvider>
        <TestComponent />
      </ThemeProvider>
    </IntlProvider>
  )

  await assertFragmentSnapshot(fragment, new URL('./FloorsWorksheet.snapshot.txt', import.meta.url))
})
