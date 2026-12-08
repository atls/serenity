import { it } from 'node:test'
import { assertFragmentSnapshot, renderFragment } from '@testing/fragment-dom'
import { IntlProvider }  from 'react-intl'
import React             from 'react'

import { ThemeProvider } from '@ui/theme'

import Navigation        from '../index.js'

it('renders the Navigation fragment', (t) => {
  const fragment = renderFragment(t,
        <IntlProvider locale='ru' defaultLocale='ru' messages={{}}>
          <ThemeProvider>
            <Navigation />
          </ThemeProvider>
        </IntlProvider>
      )

  assertFragmentSnapshot(fragment, new URL('./Navigation.snapshot.txt', import.meta.url))
})
