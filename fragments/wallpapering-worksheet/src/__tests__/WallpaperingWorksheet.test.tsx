import { it } from 'node:test'
import { assertFragmentSnapshot, renderFragment } from '@testing/fragment-dom'
import { IntlProvider }          from 'react-intl'
import { useIntl }               from 'react-intl'
import React                     from 'react'

import { ThemeProvider }         from '@ui/theme'

import { WallpaperingWorksheet } from '../WallpaperingWorksheet.js'

const TestComponent = () => {
  const intl = useIntl()

  return <WallpaperingWorksheet intl={intl} />
}

it('renders the Wallpapering worksheet', (t) => {
  const fragment = renderFragment(t,
        <IntlProvider locale='ru' defaultLocale='ru' messages={{}}>
          <ThemeProvider>
            <TestComponent />
          </ThemeProvider>
        </IntlProvider>
      )

  assertFragmentSnapshot(fragment, new URL('./WallpaperingWorksheet.snapshot.txt', import.meta.url))
})
