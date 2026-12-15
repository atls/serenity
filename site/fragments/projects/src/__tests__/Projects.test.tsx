import '@testing/fragment-dom'
import '@testing/fragment-dom/hyperion'

import assert                     from 'node:assert/strict'
import { it }                     from 'node:test'

import { MockedProvider }         from '@apollo/client/testing/react'
import { findByRole }             from '@testing-library/dom'
import { IntlProvider }           from 'react-intl'
import { useIntl }                from 'react-intl'
import React                      from 'react'

import { SearchProjectsDocument } from '@serenity/api/serenity/public'
import { ThemeProvider }          from '@ui/theme'
import { renderFragment }         from '@testing/fragment-dom'

const { Projects } = await import('../Projects.js')
const { default: ProjectsFragment } = await import('../index.js')

const TestComponent = () => {
  const intl = useIntl()

  return <Projects intl={intl} />
}

it('renders the Projects fragment', (t) => {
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

it('renders a public search result with a category filter and nullable fields', async (t) => {
  const row = {
    id: 'order',
    name: 'Repair the floor',
    category: { id: 'repairs', name: 'Repairs' },
    budget: 1200,
    description: null,
    publicationDate: null,
    legalEntitiesOnly: false,
    views: 2,
    replyCount: 0,
  }
  const request = {
    query: SearchProjectsDocument,
    variables: { query: 'floor', filters: { categoryId: 'repairs' } },
  }
  const result = { data: { search: { projects: { rows: [row] } } } }
  renderFragment(
    t,
    <MockedProvider mocks={[{ request, result }]}>
      <IntlProvider locale='ru' defaultLocale='ru'>
        <ThemeProvider>
          <ProjectsFragment query='floor' activeCategory='repairs' onSearch={t.mock.fn()} />
        </ThemeProvider>
      </IntlProvider>
    </MockedProvider>
  )

  const link = await findByRole(document.body, 'link', { name: 'Repair the floor' })
  assert.equal(link.getAttribute('href'), '/projects/order')
})
