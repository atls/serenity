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
  const result = {
    data: {
      search: {
        specialists: { rows: [row, { ...row, id: 'missing', profile: null, portfolio: [] }] },
      },
    },
  }
  const view = render(
    <MemoryRouterProvider url='/specialists?q=floor&catId=repairs'>
      <MockedProvider mocks={[{ request, result }]}>
        <IntlProvider locale='ru' defaultLocale='ru'>
          <Results
            query='floor'
            activeCategory='repairs'
            loginUrl={(path) =>
              `https://accounts.example.test/login?return_to=${encodeURIComponent(
                `https://site.example.test${path}`
              )}`
            }
            onSearch={t.mock.fn()}
            onReset={t.mock.fn()}
          />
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
  assert.ok(view.getByRole('link', { name: 'Специалист' }))
  assert.equal(view.queryByRole('link', { name: 'Написать: Специалист' }), null)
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
