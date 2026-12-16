import '@testing/fragment-dom'
import '@testing/fragment-dom/hyperion'

import assert             from 'node:assert/strict'
import { it }             from 'node:test'

import { IntlProvider }   from 'react-intl'
import React              from 'react'

import { ThemeProvider }  from '@ui/theme'
import { renderFragment } from '@testing/fragment-dom'

const { default: Navigation } = await import('../../index.js')

it('renders the Navigation fragment', async (t) => {
  const fragment = renderFragment(
    t,
    <IntlProvider locale='ru' defaultLocale='ru' messages={{}}>
      <ThemeProvider>
        <Navigation />
      </ThemeProvider>
    </IntlProvider>
  )

  assert.ok(fragment.querySelector('a[href="/"] [role="img"][aria-label="Serenity"]'))
  assert.ok(fragment.querySelector('a[href="/specialists"]'))
  assert.ok(fragment.querySelector('a[href="/projects"]'))
  assert.ok(fragment.querySelector('button[aria-label="Меню"][aria-expanded="false"]'))
  assert.ok(fragment.querySelector('button:not([aria-label])[aria-expanded="false"]'))
})
