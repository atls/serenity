import 'global-jsdom/register'
import '@serenity/ui/tests/hyperion'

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
    id: 'specialist',
    interaction: null,
    specialisation: null,
    profile: { photo: null, personalInformation: { firstName: 'Test', lastName: 'Specialist' } },
    description: null,
    portfolio: [
      { name: 'Floor', images: [{ id: 'floor', url: '/floor.png' }] },
      { name: 'Wall', images: [{ id: 'wall', url: '/wall.png' }] },
    ],
    rating: 0,
  }
  const request = { query, variables: { query: 'floor', filters: { specialisationId: 'repairs' } } }
  const result = { data: { search: { specialists: { rows: [row] } } } }
  const view = render(
    <MemoryRouterProvider url='/specialists?q=floor&catId=repairs'>
      <MockedProvider mocks={[{ request, result }]}>
        <IntlProvider locale='ru' defaultLocale='ru'>
          <ThemeProvider>
            <Results
              query='floor'
              activeCategory='repairs'
              loginUrl='https://accounts.example.test/login?return_to=https%3A%2F%2Fsite.example.test%2F'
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
  const link = await view.findByRole('link', { name: 'Test Specialist' })
  assert.equal(link.getAttribute('href'), `/specialists/${row.id}`)
  assert.equal(
    view.getByRole('link', { name: 'Профиль: Test Specialist' }).getAttribute('href'),
    '/specialists/specialist'
  )
  const contact = view.getByRole('link', { name: 'Написать: Test Specialist' })
  assert.equal(
    new URL(contact.getAttribute('href') ?? '').searchParams.get('return_to'),
    'https://site.example.test/specialists/specialist'
  )
  const photo = view.getByRole('button', { name: 'Wall' })
  photo.focus()
  fireEvent.click(photo)
  const dialog = await view.findByRole('dialog', { name: 'Wall' })
  fireEvent.keyDown(dialog, { key: 'ArrowLeft' })
  assert.ok(view.getByRole('dialog', { name: 'Floor' }))
  fireEvent.keyDown(dialog, { key: 'Escape' })
  assert.equal(view.queryByRole('dialog'), null)
  assert.equal(document.activeElement, photo)
})
