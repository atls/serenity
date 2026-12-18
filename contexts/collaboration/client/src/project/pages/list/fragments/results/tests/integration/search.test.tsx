import 'global-jsdom/register'
import '@serenity/ui/tests/hyperion'

import assert                              from 'node:assert/strict'
import { it }                              from 'node:test'

import { MockedProvider }                  from '@apollo/client/testing/react'
import { fireEvent }                       from '@testing-library/react'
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
    address: { formatted: 'District' },
    owner: {
      profile: { personalInformation: { firstName: 'Test', lastName: 'Customer' }, photo: null },
    },
  }
  const request = { query, variables: { query: 'floor', filters: { categoryId: 'repairs' } } }
  const result = {
    data: {
      search: {
        projects: {
          rows: [
            row,
            ...Array.from({ length: 5 }, (_, i) => ({
              ...row,
              id: String(i),
              name: `Order ${i + 2}`,
            })),
          ],
        },
      },
    },
  }
  const view = render(
    <MemoryRouterProvider url='/projects?q=floor&catId=repairs'>
      <MockedProvider mocks={[{ request, result }]}>
        <IntlProvider locale='ru' defaultLocale='ru'>
          <ThemeProvider>
            <Results
              query='floor'
              activeCategory='repairs'
              onSearch={t.mock.fn()}
              onReset={t.mock.fn()}
            />
          </ThemeProvider>
        </IntlProvider>
      </MockedProvider>
    </MemoryRouterProvider>
  )
  t.after(view.unmount)
  assert.equal(view.getByDisplayValue('floor'), view.getByRole('searchbox'))
  const link = await view.findByRole('link', { name: 'Repair the floor' })
  assert.equal(link.getAttribute('href'), `/projects/${row.id}`)
  assert.equal(view.getByRole('link', { name: 'Order 6' }).getAttribute('href'), '/projects/4')
  assert.equal(view.queryByRole('button', { name: '2' }), null)
  assert.equal(view.queryByText('6'), null)
  assert.equal(view.getAllByText('Test Customer').length, 6)
})

it('distinguishes a failed search from no results and retries the same filters', async (t) => {
  const request = { query, variables: { query: 'floor', filters: { categoryId: 'repairs' } } }
  const mocks = [
    { request, error: new Error('failed'), delay: 20 },
    { request, result: { data: { search: { projects: { rows: [] } } } } },
  ]
  const view = render(
    <MemoryRouterProvider url='/projects?q=floor&catId=repairs'>
      <MockedProvider mocks={mocks}>
        <IntlProvider locale='ru' defaultLocale='ru'>
          <ThemeProvider>
            <Results
              query='floor'
              activeCategory='repairs'
              onSearch={t.mock.fn()}
              onReset={t.mock.fn()}
            />
          </ThemeProvider>
        </IntlProvider>
      </MockedProvider>
    </MemoryRouterProvider>
  )
  t.after(view.unmount)
  assert.ok(view.getByText('Ищем результаты…'))
  assert.equal(view.queryByText('Ничего не нашли'), null)
  fireEvent.click(await view.findByRole('button', { name: 'Повторить' }))
  assert.ok(await view.findByText('Ничего не нашли'))
  assert.equal(view.queryByRole('alert'), null)
})
