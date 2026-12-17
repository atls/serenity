import 'global-jsdom/register'
import assert            from 'node:assert/strict'
import { it }            from 'node:test'

import { render }        from '@testing-library/react'
import { IntlProvider }  from 'react-intl'
import { useIntl }       from 'react-intl'
import React             from 'react'

import { ThemeProvider } from '@ui/theme'

import { ProjectShort }  from '../../ProjectShort.js'

const TestComponent = () => {
  const intl = useIntl()

  return <ProjectShort intl={intl} id='p1' name='Painting' />
}

it('renders the Customer projects list', (t) => {
  const view = render(
    <IntlProvider locale='ru' defaultLocale='ru' messages={{}}>
      <ThemeProvider>
        <TestComponent />
      </ThemeProvider>
    </IntlProvider>
  )
  t.after(view.unmount)

  assert.equal(view.getByRole('link', { name: 'Painting' }).getAttribute('href'), '/projects/p1')
})
