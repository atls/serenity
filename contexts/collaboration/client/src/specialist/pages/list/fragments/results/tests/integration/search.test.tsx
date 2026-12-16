import '@testing/fragment-dom'
import '@testing/fragment-dom/hyperion'

import assert                                 from 'node:assert/strict'
import { it }                                 from 'node:test'

import { MockedProvider }                     from '@apollo/client/testing/react'
import { fireEvent }                          from '@testing-library/react'
import { render }                             from '@testing-library/react'
import { MemoryRouterProvider }               from 'next-router-mock/MemoryRouterProvider/next-13.5'
import { IntlProvider }                       from 'react-intl'
import React                                  from 'react'

import { ThemeProvider }                      from '@ui/theme'
import { SearchSpecialistsDocument as query } from '@serenity/api/serenity/public'

const { Results } = await import('../../fragment.js')

it('renders a specialist from the specialisation search and keeps the query visible', async (t) => {
  const row = {
    __typename: 'Specialist',
    id: 'specialist',
    interaction: null,
    specialisation: null,
    profile: { photo: null, personalInformation: { firstName: 'Test', lastName: 'Specialist' } },
    description: null,
    portfolio: [],
  }
  const request = { query, variables: { query: 'floor', filters: { specialisationId: 'repairs' } } }
  const result = { data: { search: { specialists: { rows: [row] } } } }
  const view = render(
    <MemoryRouterProvider url='/specialists?q=floor&catId=repairs'>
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
  const link = await view.findByRole('link', { name: 'Test Specialist' })
  assert.doesNotMatch(view.container.textContent, /Рейтинг|Отзыв|Specialist0/)
  assert.equal(link.getAttribute('href'), `/specialists/${row.id}`)
})

it('keeps the query and category after a failed request and offers a way out of empty results', async (t) => {
  const request = { query, variables: { query: 'floor', filters: { specialisationId: 'repairs' } } }
  const onSearch = t.mock.fn()
  const result = { data: { search: { specialists: { rows: [] } } } }
  const view = render(
    <MemoryRouterProvider url='/specialists?q=floor&catId=repairs'>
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
