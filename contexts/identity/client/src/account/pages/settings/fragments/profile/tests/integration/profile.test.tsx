import '@testing/fragment-dom'
import '@testing/fragment-dom/hyperion'

import assert        from 'node:assert/strict'
import { it }        from 'node:test'

import { fireEvent } from '@testing-library/react'
import { render }    from '@testing-library/react'
import React         from 'react'

const { Profile } = await import('../../fragment.js')

it('keeps entered profile fields on failure and sends trimmed values when retried', async (t) => {
  const original = globalThis.FormData
  globalThis.FormData = window.FormData
  t.after(() => {
    globalThis.FormData = original
  })
  const save = t.mock.fn(async () => false)
  const view = render(
    <Profile
      member={{
        id: 'user',
        profile: {
          type: 'customer',
          website: null,
          personalInformation: { firstName: 'First', lastName: 'Last' },
          photo: null,
          address: null,
          contactInformation: null,
        },
      }}
      actions={{
        save,
        upload: async () => {
          throw new Error('Unexpected upload')
        },
      }}
    />
  )
  t.after(view.unmount)
  assert.ok(view.container.querySelector('input[type=file]'))
  const name = view.getByRole('textbox', { name: 'Имя' })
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
    undefined,
  ])
})

it('does not reuse unsaved fields when the authenticated member changes', async (t) => {
  const { SettingsPage } = await import('../../../../page.js')
  const actions = {
    save: async () => true,
    upload: async () => {
      throw new Error('Unexpected upload')
    },
  }
  const member = (id: string) => ({
    id,
    profile: {
      type: 'customer',
      website: null,
      personalInformation: { firstName: id, lastName: 'Test' },
      address: null,
      contactInformation: null,
      photo: null,
    },
  })
  const view = render(<SettingsPage member={member('First')} actions={actions} />)
  t.after(view.unmount)
  fireEvent.change(view.getByRole('textbox', { name: 'Имя' }), { target: { value: 'Unsaved' } })
  view.rerender(<SettingsPage member={member('Second')} actions={actions} />)
  assert.ok(!view.queryByDisplayValue('Unsaved'))
  assert.ok(view.getByDisplayValue('Second'))
})

it('keeps professional fields on partial failure and resubmits the current selection', async (t) => {
  const original = globalThis.FormData
  globalThis.FormData = window.FormData
  t.after(() => {
    globalThis.FormData = original
  })
  const attempts: Array<string> = []
  const view = render(
    <Profile
      member={{
        id: 'specialist',
        profile: {
          type: 'specialist',
          personalInformation: { firstName: 'First', lastName: 'Last' },
          photo: null,
          address: null,
          contactInformation: null,
          website: 'https://profile.example.test/',
        },
      }}
      actions={{
        upload: async () => {
          throw new Error('Unexpected upload')
        },
        save: async (details, _, form) => {
          assert.equal(details.website, 'https://profile.example.test/')
          const value = form?.get('mainSpecialisation')
          assert.ok(typeof value === 'string')
          attempts.push(value)
          return attempts.length === 1 ? 'partial' : true
        },
      }}
    >
      <input name='mainSpecialisation' defaultValue='one' aria-label='service' />
    </Profile>
  )
  t.after(view.unmount)
  const submit = view.getByRole('button', { name: 'Сохранить изменения' })
  fireEvent.click(submit)
  await view.findByText(/Личные данные сохранены/)
  fireEvent.change(view.getByDisplayValue('one'), { target: { value: 'two' } })
  fireEvent.click(submit)
  await view.findByText('Изменения сохранены')
  assert.deepEqual(attempts, ['one', 'two'])
})
