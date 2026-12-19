import 'global-jsdom/register'
import '@serenity/ui/tests/hyperion'
import assert           from 'node:assert/strict'
import { it }           from 'node:test'

import { render }       from '@testing-library/react'
import { fireEvent }    from '@testing-library/react'
import { IntlProvider } from 'react-intl'
import React            from 'react'

const { SpecialistPage } = await import('@collaboration/client/specialist/detail')
const { Portfolio } = await import('../../fragments/portfolio/fragment.js')
it('keeps feedback and details readable without either profile', (t) => {
  const item = {
    id: 'missing',
    description: 'Repair',
    profile: null,
    interaction: null,
    specialisation: null,
    reviewCount: 1,
    rating: 5,
    completedProjects: 1,
    portfolio: [],
    reviews: [{ id: 'review', customer: null, rating: 5, comment: 'Great' }],
  }
  const view = render(
    <IntlProvider locale='ru' defaultLocale='ru'>
      <SpecialistPage item={item} />
    </IntlProvider>
  )
  t.after(view.unmount)
  assert.ok(view.getByText('Специалист'))
  assert.ok(view.getByText('Repair'))
  assert.ok(view.getByText('Автор недоступен'))
  assert.ok(view.getByText('Great'))
  assert.equal(view.queryByText('Связаться'), null)
})

it('shows a company name and zero completed projects with the contact action', (t) => {
  const item = {
    id: 'company',
    description: null,
    profile: null,
    interaction: { formOfWork: 'company', name: 'Studio', numberOfEmployees: '4' },
    specialisation: null,
    reviewCount: 0,
    rating: 0,
    completedProjects: 0,
    portfolio: [],
    reviews: [],
  }
  const view = render(<SpecialistPage item={item} contact='Contact' />)
  t.after(view.unmount)
  assert.ok(view.getByRole('heading', { name: 'Studio' }))
  assert.ok(view.getByText('Выполнено проектов'))
  assert.ok(view.getByText('0'))
  assert.ok(view.getByText('4'))
  assert.ok(view.getByText('Contact'))
})

it('tracks and reverses a gallery swipe relative to where the gesture began', (t) => {
  const view = render(
    <IntlProvider locale='ru' defaultLocale='ru' messages={{}}>
      <Portfolio
        works={[
          {
            name: 'Gallery',
            images: [
              { id: 'one', url: '/gallery-one.png' },
              { id: 'two', url: '/gallery-two.png' },
            ],
          },
        ]}
      />
    </IntlProvider>
  )
  t.after(view.unmount)

  fireEvent.click(view.getAllByRole('button', { name: 'Gallery' })[0])
  const dialog = view.getByRole('dialog')
  const swipe = (from: number, to: number) => {
    fireEvent.touchStart(dialog, { touches: [{ clientX: from, clientY: 0 }] })
    fireEvent.touchEnd(dialog, { changedTouches: [{ clientX: to, clientY: 0 }] })
  }
  swipe(100, 50)
  assert.match(view.getByRole('img').style.backgroundImage, /gallery-two/)
  swipe(50, 100)
  assert.match(view.getByRole('img').style.backgroundImage, /gallery-one/)
  fireEvent.keyDown(dialog, { key: 'Escape' })
})
