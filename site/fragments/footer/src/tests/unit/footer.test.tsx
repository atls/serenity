import 'global-jsdom/register'

import assert            from 'node:assert/strict'
import { it }            from 'node:test'

import { render }        from '@testing-library/react'
import { IntlProvider }  from 'react-intl'
import React             from 'react'

import { ThemeProvider } from '@ui/theme'

import Footer            from '../../index.js'

it('renders an empty div inside the locale and theme providers', (t) => {
  const view = render(
    <IntlProvider locale='ru' defaultLocale='ru' messages={{}}>
      <ThemeProvider>
        <Footer />
      </ThemeProvider>
    </IntlProvider>
  )
  t.after(view.unmount)
  assert.equal(view.container.innerHTML, '<div></div>')
})
