import '@testing/fragment-dom'
import '@testing/fragment-dom/hyperion'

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
    legalEntitiesOnly: true,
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
  assert.ok(view.getByRole('heading', { name: row.name, level: 2 }))
  assert.ok(view.getByText('Только для юридических лиц'))
  assert.ok(view.getByText('0 откликов'))
  assert.ok(view.getByText('2 просмотра'))
  assert.ok(view.getByText('Repairs'))
})

it('keeps the query and category after a failed request and offers a way out of empty results', async (t) => {
  const request = { query, variables: { query: 'floor', filters: { categoryId: 'repairs' } } }
  const onSearch = t.mock.fn()
  const result = { data: { search: { projects: { rows: [] } } } }
  const view = render(
    <MemoryRouterProvider url='/projects?q=floor&catId=repairs'>
      <MockedProvider
        mocks={[
          { request, error: new Error('unavailable') },
          { request, result },
        ]}
      >
        <IntlProvider locale='ru' defaultLocale='ru'>
          <ThemeProvider>
            <Results query='floor' activeCategory='repairs' onSearch={onSearch} />
          </ThemeProvider>
        </IntlProvider>
      </MockedProvider>
    </MemoryRouterProvider>
  )
  t.after(view.unmount)
  assert.equal(view.getByRole('searchbox'), view.getByDisplayValue('floor'))
  await view.findByRole('alert')
  assert.equal(view.queryByRole('status'), null)
  fireEvent.click(view.getByRole('button', { name: 'Повторить' }))
  await view.findByText(/не найден/iu)
  assert.equal(view.queryByRole('alert'), null)
  assert.equal(view.getByRole('searchbox'), view.getByDisplayValue('floor'))
  fireEvent.click(view.getByRole('button', { name: 'Очистить запрос' }))
  assert.deepEqual(onSearch.mock.calls[0].arguments, [''])
})
