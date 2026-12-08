import { it } from 'node:test'
import { assertFragmentSnapshot, renderFragment } from '@testing/fragment-dom'
import { IntlProvider }      from 'react-intl'
import React                 from 'react'

import { ThemeProvider }     from '@ui/theme'

import ChooseSpecialistModal from '../index.js'

it('renders the Choose specialist modal fragment', (t) => {
  const fragment = renderFragment(t,
        <IntlProvider locale='ru' defaultLocale='ru' messages={{}}>
          <ThemeProvider>
            <ChooseSpecialistModal />
          </ThemeProvider>
        </IntlProvider>
      )

  assertFragmentSnapshot(fragment, new URL('./ChooseSpecialistModal.snapshot.txt', import.meta.url))
})
