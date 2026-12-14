import '@testing/fragment-dom'

import { it }                     from 'node:test'

import { IntlProvider }           from 'react-intl'
import React                      from 'react'

import { ThemeProvider }          from '@ui/theme'
import { assertFragmentSnapshot } from '@testing/fragment-dom'
import { renderFragment }         from '@testing/fragment-dom'

import ChooseSpecialistModal      from '../index.js'

it('renders the Choose specialist modal fragment', async (t) => {
  const fragment = renderFragment(
    t,
    <IntlProvider locale='ru' defaultLocale='ru' messages={{}}>
      <ThemeProvider>
        <ChooseSpecialistModal />
      </ThemeProvider>
    </IntlProvider>
  )

  await assertFragmentSnapshot(
    fragment,
    new URL('./ChooseSpecialistModal.snapshot.txt', import.meta.url)
  )
})
