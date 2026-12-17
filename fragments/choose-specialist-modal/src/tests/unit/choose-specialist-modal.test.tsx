import 'global-jsdom/register'
import assert                from 'node:assert/strict'
import { it }                from 'node:test'

import { render }            from '@testing-library/react'
import { IntlProvider }      from 'react-intl'
import React                 from 'react'

import { ThemeProvider }     from '@ui/theme'

import ChooseSpecialistModal from '../../index.js'

it('renders the Choose specialist modal fragment', (t) => {
  const view = render(
    <IntlProvider locale='ru' defaultLocale='ru' messages={{}}>
      <ThemeProvider>
        <ChooseSpecialistModal />
      </ThemeProvider>
    </IntlProvider>
  )
  t.after(view.unmount)

  assert.equal(view.container.childElementCount, 0)
})
