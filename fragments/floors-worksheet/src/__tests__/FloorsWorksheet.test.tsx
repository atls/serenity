import { it } from 'node:test'
import { assertFragmentSnapshot, renderFragment } from '@testing/fragment-dom'
import { IntlProvider }    from 'react-intl'
import { useIntl }         from 'react-intl'
import React               from 'react'

import { ThemeProvider }   from '@ui/theme'

import { FloorsWorksheet } from '../FloorsWorksheet.js'

const TestComponent = () => {
  const intl = useIntl()

  return <FloorsWorksheet intl={intl} />
}

it('renders the Floors worksheet', (t) => {
  const fragment = renderFragment(t,
        <IntlProvider locale='ru' defaultLocale='ru' messages={{}}>
          <ThemeProvider>
            <TestComponent />
          </ThemeProvider>
        </IntlProvider>
      )

  assertFragmentSnapshot(fragment, new URL('./FloorsWorksheet.snapshot.txt', import.meta.url))
})
