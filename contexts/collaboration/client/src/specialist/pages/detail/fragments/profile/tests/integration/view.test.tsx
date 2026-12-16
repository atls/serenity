import '@testing/fragment-dom'
import '@testing/fragment-dom/hyperion'

import assert             from 'node:assert/strict'
import { it }             from 'node:test'

import { MockedProvider } from '@apollo/client/testing/react'
import { render }         from '@testing-library/react'
import { fireEvent }      from '@testing-library/react'
import { IntlProvider }   from 'react-intl'
import React              from 'react'
const { ChatLogin } = await import('../../../../../../../discussion/widgets/chat/index.js')

const { SpecialistPage } = await import('../../../../page.js')
const specialist = {
  id: 'one',
  description: null,
  completedProjects: 0,
  interaction: null,
  specialisation: null,
  profile: { personalInformation: { firstName: '', lastName: '' }, photo: null },
  portfolio: [],
}

it('keeps an unnamed specialist without photos or work visible without reviews or private contact details', (t) => {
  const login = t.mock.fn()
  const view = render(
    <IntlProvider locale='ru' defaultLocale='ru'>
      <MockedProvider>
        <ChatLogin.Provider value={login}>
          <SpecialistPage specialist={specialist} />
        </ChatLogin.Provider>
      </MockedProvider>
    </IntlProvider>
  )
  t.after(view.unmount)
  assert.ok(view.getByRole('heading', { name: 'Специалист' }))
  assert.ok(view.getByText('Пока нет примеров работ'))
  assert.ok(
    view.container.querySelector('#portfolio')?.contains(view.getByText('Пока нет примеров работ'))
  )
  fireEvent.click(view.getByRole('button', { name: 'Связаться' }))
  assert.equal(login.mock.callCount(), 1)
  assert.doesNotMatch(
    view.container.textContent,
    /Рейтинг|Отзывы|Отзывов|Контакты|Телефон|Адрес|Подписаться/
  )
  assert.equal(view.container.querySelector('img[src=""]'), null)
})

it('shows real work, handles a reversed swipe, and returns to the selected project', (t) => {
  const { prototype } = window.HTMLDialogElement
  Object.defineProperties(prototype, {
    showModal: {
      configurable: true,
      value(this: HTMLDialogElement) {
        this.open = true
      },
    },
    close: {
      configurable: true,
      value(this: HTMLDialogElement) {
        this.open = false
      },
    },
  })
  t.after(() => {
    Reflect.deleteProperty(prototype, 'showModal')
    Reflect.deleteProperty(prototype, 'close')
  })
  const work = {
    id: 'work',
    name: 'Кухня',
    images: [
      { id: 'one', url: '/one.png' },
      { id: 'two', url: '/two.png' },
    ],
  }
  const view = render(
    <IntlProvider locale='ru' defaultLocale='ru'>
      <MockedProvider>
        <ChatLogin.Provider value={null}>
          <SpecialistPage
            specialist={{
              ...specialist,
              interaction: { formOfWork: 'company', name: 'Студия', numberOfEmployees: '3' },
              specialisation: { main: [{ name: 'Дизайн' }], additional: [{ name: 'Отделка' }] },
              portfolio: [work, { id: 'empty', name: 'План', images: [] }],
            }}
          />
        </ChatLogin.Provider>
      </MockedProvider>
    </IntlProvider>
  )
  t.after(view.unmount)
  assert.ok(view.getByRole('heading', { name: 'Студия' }))
  assert.ok(view.getByText('Отделка'))
  assert.ok(view.getByText('План'))
  fireEvent.click(view.getByRole('button', { name: 'Кухня' }))
  const dialog = view.getByRole('dialog', { name: 'Кухня' })
  const image = () => dialog.querySelector('img[alt="Кухня"]')?.getAttribute('src')
  assert.equal(image(), '/one.png')
  const swipe = (from: number, to: number) => {
    fireEvent.touchStart(dialog, { touches: [{ clientX: from, clientY: 20 }] })
    fireEvent.touchEnd(dialog, { changedTouches: [{ clientX: to, clientY: 20 }] })
  }
  swipe(160, 20)
  assert.equal(image(), '/two.png')
  swipe(30, 170)
  assert.equal(image(), '/one.png')
  fireEvent.keyDown(dialog, { key: 'ArrowRight' })
  assert.equal(image(), '/two.png')
  fireEvent.click(view.getByRole('button', { name: 'Закрыть' }))
  assert.equal(view.queryByRole('dialog'), null)
})
