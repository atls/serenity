import '@testing/fragment-dom'

import { it }                     from 'node:test'

import { MockedProvider }         from '@apollo/client/testing/index.js'
import { IntlProvider }           from 'react-intl'
import { useIntl }                from 'react-intl'
import React                      from 'react'

import { ThemeProvider }          from '@ui/theme'
import { assertFragmentSnapshot } from '@testing/fragment-dom'
import { renderFragment }         from '@testing/fragment-dom'

import { ProjectReply }           from '../ProjectReply.js'

const TestComponent = () => {
  const intl = useIntl()

  return <ProjectReply intl={intl} />
}

it('renders the Project reply', async (t) => {
  const fragment = renderFragment(
    t,
    <MockedProvider mocks={[]} addTypename={false}>
      <IntlProvider locale='ru' defaultLocale='ru' messages={{}}>
        <ThemeProvider>
          <TestComponent />
        </ThemeProvider>
      </IntlProvider>
    </MockedProvider>
  )

  await assertFragmentSnapshot(fragment, new URL('./ProjectReply.snapshot.txt', import.meta.url))
})
