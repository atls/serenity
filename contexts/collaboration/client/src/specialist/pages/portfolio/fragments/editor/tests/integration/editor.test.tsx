import '@testing/fragment-dom'
import '@testing/fragment-dom/hyperion'

import assert           from 'node:assert/strict'
import { it }           from 'node:test'

import { render }       from '@testing-library/react'
import { fireEvent }    from '@testing-library/react'
import { IntlProvider } from 'react-intl'
import React            from 'react'

const { Editor } = await import('../../fragment.js')

it('keeps edits after failure and only submits remaining images in their original order', async (t) => {
  const save = t.mock.fn(async () => false)
  const view = render(
    <IntlProvider locale='ru' defaultLocale='ru'>
      <Editor
        work={{
          id: 'work',
          name: 'Кухня',
          images: [
            { id: 'one', url: '/one' },
            { id: 'two', url: '/two' },
          ],
        }}
        actions={{
          save,
          upload: async () => {
            throw new Error('Already uploaded')
          },
          confirm: async () => false,
        }}
      />
    </IntlProvider>
  )
  t.after(view.unmount)
  const name = view.getByRole('textbox', { name: 'Название проекта' })
  fireEvent.change(name, { target: { value: '  Новая кухня  ' } })
  fireEvent.click(view.getByRole('button', { name: 'Убрать фото 1' }))
  const button = view.getByRole('button', { name: 'Сохранить изменения' })
  fireEvent.click(button)
  await view.findByRole('alert')
  assert.ok(name instanceof window.HTMLInputElement)
  assert.equal(name.value, '  Новая кухня  ')
  assert.deepEqual(save.mock.calls.at(0)?.arguments, ['Новая кухня', ['two']])
  fireEvent.click(view.getByRole('button', { name: 'Убрать фото 1' }))
  fireEvent.click(button)
  await view.findByText('Добавьте хотя бы одно изображение')
  assert.equal(save.mock.callCount(), 1)
})
