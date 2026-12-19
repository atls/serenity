import 'global-jsdom/register'
import '@serenity/ui/tests/hyperion'

import assert           from 'node:assert/strict'
import { it }           from 'node:test'

import { fireEvent }    from '@testing-library/react'
import { render }       from '@testing-library/react'
import { IntlProvider } from 'react-intl'
import React            from 'react'

import { Navigation }   from '@serenity/ui/tests/navigation'

const { SpecialistsPage } = await import('@collaboration/client/specialist/list')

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
  const result = {
    data: {
      search: {
        specialists: { rows: [row, { ...row, id: 'missing', profile: null, portfolio: [] }] },
      },
    },
  }
  const view = render(
    <Navigation url='/specialists?q=floor&catId=repairs' routes={[]}>
      <IntlProvider locale='ru' defaultLocale='ru'>
        <SpecialistsPage
          items={result.data.search.specialists.rows}
          groups={[]}
          failed={false}
          loginUrl={(path) =>
            `https://accounts.example.test/login?return_to=${encodeURIComponent(
              `https://site.example.test${path}`
            )}`
          }
        />
      </IntlProvider>
    </Navigation>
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
