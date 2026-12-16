import '@testing/fragment-dom'
import '@testing/fragment-dom/hyperion'

import assert           from 'node:assert/strict'
import { it }           from 'node:test'

import { fireEvent }    from '@testing-library/react'
import { render }       from '@testing-library/react'
import { IntlProvider } from 'react-intl'
import React            from 'react'

const { Profile } = await import('../../fragment.js')

it('keeps entered profile fields on failure and sends trimmed values when retried', async (t) => {
  const original = globalThis.FormData
  globalThis.FormData = window.FormData
  t.after(() => {
    globalThis.FormData = original
  })
  const save = t.mock.fn(async () => false)
  const view = render(
    <IntlProvider
      locale='ru'
      defaultLocale='ru'
      messages={{ 'cabinet.profile.firstName': 'Тестовое имя' }}
    >
      <Profile
        member={{
          id: 'user',
          profile: {
            type: 'customer',
            personalInformation: { firstName: 'First', lastName: 'Last' },
            photo: null,
            address: null,
            contactInformation: null,
          },
        }}
        actions={{
          save,
        }}
      />
    </IntlProvider>
  )
  t.after(view.unmount)
  assert.equal(view.container.querySelector('input[type=file]'), null)
  const name = view.getByRole('textbox', { name: 'Тестовое имя' })
  const city = view.getByRole('textbox', { name: 'Ваш город' })
  const submit = view.getByRole('button', { name: 'Сохранить изменения' })
  fireEvent.change(name, { target: { value: '   ' } })
  fireEvent.click(submit)
  await view.findByText('Укажите имя и фамилию')
  assert.equal(save.mock.callCount(), 0)
  fireEvent.change(name, { target: { value: '  Orion  ' } })
  fireEvent.change(city, { target: { value: 'City' } })
  fireEvent.click(submit)
  await view.findByText('Не удалось сохранить. Повторите попытку.')
  assert.equal(view.getByDisplayValue('City'), city)
  save.mock.mockImplementation(async () => true)
  fireEvent.click(submit)
  await view.findByText('Изменения сохранены')
  assert.equal(save.mock.callCount(), 2)
  assert.deepEqual(save.mock.calls[1]?.arguments, [
    { firstName: 'Orion', lastName: 'Last', address: 'City', phone: '' },
  ])
})

it('does not reuse unsaved fields when the authenticated member changes', async (t) => {
  const { SettingsPage } = await import('../../../../page.js')
  const actions = {
    save: async () => true,
  }
  const member = (id: string) => ({
    id,
    profile: {
      type: 'customer',
      personalInformation: { firstName: id, lastName: 'Test' },
      address: null,
      contactInformation: null,
      photo: null,
    },
  })
  const account = (id: string) => (
    <IntlProvider locale='ru' defaultLocale='ru'>
      <SettingsPage member={member(id)} actions={actions} />
    </IntlProvider>
  )
  const view = render(account('First'))
  t.after(view.unmount)
  fireEvent.change(view.getByRole('textbox', { name: 'Имя' }), { target: { value: 'Unsaved' } })
  view.rerender(account('Second'))
  assert.ok(!view.queryByDisplayValue('Unsaved'))
  assert.ok(view.getByDisplayValue('Second'))
})
