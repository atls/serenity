import '@testing/fragment-dom'
import '@testing/fragment-dom/hyperion'

import assert                        from 'node:assert/strict'
import { it }                        from 'node:test'

import { MockedProvider }            from '@apollo/client/testing/react'
import { findByRole }                from '@testing-library/dom'
import { IntlProvider }              from 'react-intl'
import { useIntl }                   from 'react-intl'
import React                         from 'react'

import { SearchSpecialistsDocument } from '@serenity/api/serenity/public'
import { ThemeProvider }             from '@ui/theme'
import { renderFragment }            from '@testing/fragment-dom'

const { Specialists } = await import('../Specialists.js')
const { default: SpecialistsFragment } = await import('../index.js')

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

it('renders a public search result with a specialisation filter and nullable fields', async (t) => {
  const row = {
    id: 'specialist',
    interaction: null,
    specialisation: null,
    profile: { photo: null, personalInformation: { firstName: 'Test', lastName: 'Specialist' } },
    description: null,
    portfolio: [],
    rating: 0,
  }
  const request = {
    query: SearchSpecialistsDocument,
    variables: { query: 'floor', filters: { specialisationId: 'repairs' } },
  }
  const result = { data: { search: { specialists: { rows: [row] } } } }
  renderFragment(
    t,
    <MockedProvider mocks={[{ request, result }]}>
      <IntlProvider locale='ru' defaultLocale='ru'>
        <ThemeProvider>
          <SpecialistsFragment query='floor' activeCategory='repairs' onSearch={t.mock.fn()} />
        </ThemeProvider>
      </IntlProvider>
    </MockedProvider>
  )

  const link = await findByRole(document.body, 'link', { name: 'Test Specialist' })
  assert.equal(link.getAttribute('href'), '/specialists/specialist')
})
