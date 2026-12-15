import '@testing/fragment-dom'
import '@testing/fragment-dom/hyperion'

import assert             from 'node:assert/strict'
import { it }             from 'node:test'

import { MockedProvider } from '@apollo/client/testing/react'
import { IntlProvider }   from 'react-intl'
import { useIntl }        from 'react-intl'
import React              from 'react'

import { ThemeProvider }  from '@ui/theme'
import { renderFragment } from '@testing/fragment-dom'

const { Specialists } = await import('../Specialists.js')

const TestComponent = () => {
  const intl = useIntl()

  return <Specialists intl={intl} />
}

it('renders the Specialists fragment', (t) => {
  const fragment = renderFragment(
    t,
    <MockedProvider mocks={[]}>
      <IntlProvider locale='ru' defaultLocale='ru' messages={{}}>
        <ThemeProvider>
          <TestComponent />
        </ThemeProvider>
      </IntlProvider>
    </MockedProvider>
  )

  assert.ok(fragment.hasChildNodes())
})
