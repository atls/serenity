import { it } from 'node:test'
import { assertFragmentSnapshot, renderFragment } from '@testing/fragment-dom'
import { MockedProvider } from '@apollo/react-testing'
import { IntlProvider }   from 'react-intl'
import { useIntl }        from 'react-intl'
import React              from 'react'

import { ThemeProvider }  from '@ui/theme'

import { ProjectsDetail } from '../ProjectsDetail.js'

const TestComponent = () => {
  const intl = useIntl()

  return <ProjectsDetail intl={intl} />
}

it('renders the Project detail', (t) => {
  const fragment = renderFragment(t,
        <MockedProvider mocks={[]} addTypename={false}>
          <IntlProvider locale='ru' defaultLocale='ru' messages={{}}>
            <ThemeProvider>
              <TestComponent />
            </ThemeProvider>
          </IntlProvider>
        </MockedProvider>
      )

  assertFragmentSnapshot(fragment, new URL('./ProjectsDetail.snapshot.txt', import.meta.url))
})
