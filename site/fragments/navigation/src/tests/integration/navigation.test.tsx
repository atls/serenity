import '@testing/fragment-dom'
import '@testing/fragment-dom/hyperion'

import assert                from 'node:assert/strict'
import { it }                from 'node:test'

import { IntlProvider }      from 'react-intl'
import React                 from 'react'

import { ThemeProvider }     from '@ui/theme'
import { renderFragment }    from '@testing/fragment-dom'
import { observeNavigation } from '@testing/fragment-dom/navigation'

const { default: Navigation } = await import('../../index.js')

it('renders the Navigation fragment', async (t) => {
  observeNavigation(t, '/projects', 'push')
  const fragment = renderFragment(
    t,
    <IntlProvider
      locale='ru'
      defaultLocale='ru'
      messages={{ '@site/navigation-fragment.menu': 'Разделы' }}
    >
      <ThemeProvider>
        <Navigation />
      </ThemeProvider>
    </IntlProvider>
  )

  assert.ok(fragment.querySelector('a[href="/"] [role="img"][aria-label="Serenity"]'))
  assert.ok(fragment.querySelector('a[href="/specialists"]'))
  assert.ok(fragment.querySelector('nav a[href="/projects"][aria-current="page"]'))
  assert.ok(fragment.querySelector('button[aria-label="Разделы"][aria-expanded="false"]'))
  assert.ok(fragment.querySelector('button:not([aria-label])[aria-expanded="false"]'))
})
