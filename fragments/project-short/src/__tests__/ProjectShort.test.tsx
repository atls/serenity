import '@testing/fragment-dom'

import { it }                     from 'node:test'

import { IntlProvider }           from 'react-intl'
import { useIntl }                from 'react-intl'
import React                      from 'react'

import { ThemeProvider }          from '@ui/theme'
import { assertFragmentSnapshot } from '@testing/fragment-dom'
import { renderFragment }         from '@testing/fragment-dom'

import { ProjectShort }           from '../ProjectShort.js'

const TestComponent = () => {
  const intl = useIntl()

  return <ProjectShort intl={intl} />
}

it('renders the Customer projects list', async (t) => {
  const fragment = renderFragment(
    t,
    <IntlProvider locale='ru' defaultLocale='ru' messages={{}}>
      <ThemeProvider>
        <TestComponent />
      </ThemeProvider>
    </IntlProvider>
  )

  await assertFragmentSnapshot(fragment, new URL('./ProjectShort.snapshot.txt', import.meta.url))
})
