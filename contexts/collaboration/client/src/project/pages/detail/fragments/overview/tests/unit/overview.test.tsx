import 'global-jsdom/register'
import '@serenity/ui/tests/hyperion'
import assert           from 'node:assert/strict'
import { it }           from 'node:test'

import { render }       from '@testing-library/react'
import { IntlProvider } from 'react-intl'
import React            from 'react'

const { Overview } = await import('../../fragment.js')

const TestComponent = () => (
  <Overview
    project={{
      id: 'p1',
      isOwner: false,
      replies: [],
      name: 'Доставка',
      category: { name: 'Услуги' },
      description: 'Описание заказа',
      budget: 1500,
      beginningOfWork: 'soon',
      address: { formatted: 'Москва' },
      views: 3,
      replyCount: 1,
      status: 'published',
      legalEntitiesOnly: false,
      photos: [],
      publicationDate: null,
      owner: {
        member: { completedProjects: 0, openProjects: 1 },
        activity: null,
        profile: {
          address: null,
          photo: null,
          personalInformation: { firstName: 'А', lastName: 'Б' },
        },
      },
    }}
  />
)

it('renders the address, start and budget of an order from structured fields', (t) => {
  const view = render(
    <IntlProvider locale='ru' defaultLocale='ru' messages={{}}>
      <TestComponent />
    </IntlProvider>
  )
  t.after(view.unmount)

  assert.match(view.container.textContent, /Информация о проекте/)
  assert.ok(view.getByText('Скоро'))
  assert.ok(view.getByText(/1\s?500\s*₽/))
  assert.ok(view.getByText('Москва'))
})
