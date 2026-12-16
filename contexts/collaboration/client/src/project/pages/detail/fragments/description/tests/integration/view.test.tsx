import '@testing/fragment-dom'
import '@testing/fragment-dom/hyperion'

import { it }                     from 'node:test'

import { MockedProvider }         from '@apollo/client/testing/react'
import { IntlProvider }           from 'react-intl'
import { useIntl }                from 'react-intl'
import React                      from 'react'

import { ThemeProvider }          from '@ui/theme'
import { assertFragmentSnapshot } from '@testing/fragment-dom'
import { renderFragment }         from '@testing/fragment-dom'

const { ProjectsDetail } = await import('../../view.js')

const TestComponent = () => {
  const intl = useIntl()

  return <ProjectsDetail intl={intl} />
}

it('renders the Project detail', async (t) => {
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

  await assertFragmentSnapshot(
    fragment,
    new URL('./fixtures/ProjectsDetail.snapshot.txt', import.meta.url)
  )
})
