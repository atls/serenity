import '@testing/fragment-dom'
import '@testing/fragment-dom/hyperion'

import assert                                 from 'node:assert/strict'
import { it }                                 from 'node:test'

import { MockedProvider }                     from '@apollo/client/testing/react'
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
