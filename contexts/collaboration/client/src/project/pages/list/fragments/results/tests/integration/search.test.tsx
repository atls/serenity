import '@testing/fragment-dom'
import '@testing/fragment-dom/hyperion'

import assert                              from 'node:assert/strict'
import { it }                              from 'node:test'

import { MockedProvider }                  from '@apollo/client/testing/react'
import { render }                          from '@testing-library/react'
import { MemoryRouterProvider }            from 'next-router-mock/MemoryRouterProvider/next-13.5'
import { IntlProvider }                    from 'react-intl'
import React                               from 'react'

import { ThemeProvider }                   from '@ui/theme'
import { SearchProjectsDocument as query } from '@serenity/api/serenity/public'

const { Results } = await import('../../fragment.js')

it('renders a project from the category search and keeps the query visible', async (t) => {
  const row = {
    id: 'order',
    name: 'Repair the floor',
    category: { id: 'repairs', name: 'Repairs' },
    description: null,
    budget: 1200,
    legalEntitiesOnly: false,
    views: 2,
    replyCount: 0,
    publicationDate: null,
  }
  const request = { query, variables: { query: 'floor', filters: { categoryId: 'repairs' } } }
  const result = { data: { search: { projects: { rows: [row] } } } }
  const view = render(
    <MemoryRouterProvider url='/projects?q=floor&catId=repairs'>
      <MockedProvider mocks={[{ request, result }]}>
        <IntlProvider locale='ru' defaultLocale='ru'>
          <ThemeProvider>
            <Results query='floor' activeCategory='repairs' onSearch={t.mock.fn()} />
          </ThemeProvider>
        </IntlProvider>
      </MockedProvider>
    </MemoryRouterProvider>
  )
  t.after(view.unmount)
  assert.equal(view.getByDisplayValue('floor'), view.getByRole('searchbox'))
  const link = await view.findByRole('link', { name: 'Repair the floor' })
  assert.equal(link.getAttribute('href'), `/projects/${row.id}`)
})
