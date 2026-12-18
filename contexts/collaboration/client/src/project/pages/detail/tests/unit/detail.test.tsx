import 'global-jsdom/register'
import '@serenity/ui/tests/hyperion'
import assert             from 'node:assert/strict'
import { it }             from 'node:test'

import { MockedProvider } from '@apollo/client/testing/react'
import { render }         from '@testing-library/react'
import { IntlProvider }   from 'react-intl'
import { useIntl }        from 'react-intl'
import React              from 'react'

import { ThemeProvider }  from '@ui/theme'

const { ProjectsDetail } = await import('../../view.js')

const TestComponent = () => {
  const intl = useIntl()

  return <ProjectsDetail intl={intl} />
}

it('renders the Project detail', (t) => {
  const view = render(
    <MockedProvider mocks={[]}>
      <IntlProvider locale='ru' defaultLocale='ru' messages={{}}>
        <ThemeProvider>
          <TestComponent />
        </ThemeProvider>
      </IntlProvider>
    </MockedProvider>
  )
  t.after(view.unmount)

  assert.match(view.container.textContent, /Информация о проекте/)
})
