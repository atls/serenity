import '@testing/fragment-dom'
import '@testing/fragment-dom/hyperion'

import assert             from 'node:assert/strict'
import { it }             from 'node:test'

import { UserContext }    from '@atls/react-user'
import { IntlProvider }   from 'react-intl'
import { createIntl }     from 'react-intl'
import React              from 'react'

import { ThemeProvider }  from '@ui/theme'
import { renderFragment } from '@testing/fragment-dom'

const { default: Navigation } = await import('../../index.js')

it('renders the Navigation fragment', async (t) => {
  const fragment = renderFragment(
    t,
    <IntlProvider locale='ru' defaultLocale='ru' messages={{}}>
      <ThemeProvider>
        <Navigation
          settings='https://office.example.test/settings'
          logout='https://id.example.test/signout'
          onLogin={() => undefined}
        />
      </ThemeProvider>
    </IntlProvider>
  )

  assert.ok(fragment.querySelector('a[href="/"] [role="img"][aria-label="Serenity"]'))
  assert.ok(fragment.querySelector('a[href="/specialists"]'))
  assert.ok(fragment.querySelector('a[href="/projects"]'))
  assert.ok(fragment.querySelector('button[aria-label="Меню"][aria-expanded="false"]'))
  assert.ok(fragment.querySelector('button:not([aria-label])[aria-expanded="false"]'))
})
const { Profile } = await import('../../Profile.js')

const SessionProvider = UserContext.Provider as React.Provider<string | null>

it('does not link customers or specialists to unavailable sections', (t) => {
  const intl = createIntl({ locale: 'ru', defaultLocale: 'ru' })
  for (const type of ['specialist', 'customer']) {
    const fragment = renderFragment(
      t,
      <SessionProvider value='member'>
        <ThemeProvider>
          <Profile
            intl={intl}
            type={type}
            name='Member'
            settings='https://office.example.test/settings'
            logout='https://id.example.test/signout'
          />
        </ThemeProvider>
      </SessionProvider>
    )
    assert.doesNotMatch(
      fragment.textContent,
      /Подписка|Портфолио|Мои проекты|Мои отклики|Создать проект/
    )
    assert.ok(fragment.querySelector('button'))
  }
})
