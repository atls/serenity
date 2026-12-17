import '@testing/fragment-dom'

import assert             from 'node:assert/strict'
import { it }             from 'node:test'

import { IntlProvider }   from 'react-intl'
import React              from 'react'

import { ThemeProvider }  from '@ui/theme'
import { renderFragment } from '@testing/fragment-dom'

import Recovery           from '../../pages/recovery/page.js'
import Registration       from '../../pages/registration/page.js'

const site = 'https://market.example.test:8443/'

for (const [name, Page, links] of [
  ['registration', Registration, ['/profile/settings', site]],
  ['recovery', Recovery, [site]],
] as const) {
  it(`shows the ${name} result without mounting a Kratos flow`, (t) => {
    const view = renderFragment(
      t,
      <IntlProvider locale='ru' defaultLocale='ru'>
        <ThemeProvider>
          <Page step='complete' siteUrl={site} />
        </ThemeProvider>
      </IntlProvider>
    )

    assert.equal(view.querySelector('input'), null)
    assert.deepEqual(
      Array.from(view.querySelectorAll('a'), (link) => link.getAttribute('href')),
      links
    )
  })
}
