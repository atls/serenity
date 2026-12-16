import '@testing/fragment-dom'
import '@testing/fragment-dom/hyperion'

import type { CreateProjectInput } from '@serenity/api/serenity/public'

import assert                      from 'node:assert/strict'
import { it }                      from 'node:test'

import { fireEvent }               from '@testing-library/react'
import { render }                  from '@testing-library/react'
import { IntlProvider }            from 'react-intl'
import React                       from 'react'

const { Editor } = await import('../../fragment.js')

const groups = [
  { id: 'metal', name: 'Металлообработка', children: [{ id: 'weld', name: 'Сварочные работы' }] },
]
const contact = { name: 'Test Customer', phone: '' }
const upload = async () => {
  throw new Error('Unexpected upload')
}
it('keeps form fields and questionnaire answers after failure and retries the same draft', async (t) => {
  const original = globalThis.FormData
  globalThis.FormData = window.FormData
  t.after(() => {
    globalThis.FormData = original
  })
  const save = t.mock.fn(async (_input: CreateProjectInput): Promise<string | null> => null)
  const view = render(
    <IntlProvider locale='ru' defaultLocale='ru'>
      <Editor
        groups={groups}
        contact={contact}
        actions={{ save, upload, confirm: async () => false }}
      />
    </IntlProvider>
  )
  t.after(view.unmount)
  fireEvent.change(view.getByLabelText('Раздел'), { target: { value: 'metal' } })
  fireEvent.change(view.getByLabelText('Услуга'), { target: { value: 'weld' } })
  fireEvent.change(view.getByLabelText('Название проекта'), { target: { value: '  Ворота  ' } })
  fireEvent.change(view.getByLabelText('Адрес объекта'), { target: { value: '  Мастерская  ' } })
  fireEvent.change(view.getByLabelText('Мой бюджет'), { target: { value: '120' } })
  fireEvent.click(view.getByRole('checkbox', { name: 'Заборы' }))
  const submit = view.getByRole('button', { name: 'Сохранить черновик' })
  fireEvent.click(submit)
  await view.findByRole('alert')
  const name = view.getByLabelText('Название проекта')
  assert.ok(name instanceof window.HTMLInputElement)
  assert.equal(name.value, '  Ворота  ')
  const checkbox = view.getByRole('checkbox', { name: 'Заборы' })
  assert.ok(checkbox instanceof window.HTMLInputElement && checkbox.checked)
  fireEvent.click(submit)
  await view.findByRole('alert')
  assert.equal(save.mock.callCount(), 2)
  const input = save.mock.calls.at(-1)?.arguments.at(0)
  assert.deepEqual(input, {
    name: 'Ворота',
    address: 'Мастерская',
    description: '',
    beginningOfWork: 'soon',
    categoryId: 'weld',
    budget: 120,
    legalEntitiesOnly: false,
    photos: [],
    worksheet: JSON.stringify({ type: 'welding', needToWeld: { fences: true } }),
  })
})

it('restores a saved draft, reports rejected files and preserves previously confirmed photos', async (t) => {
  const original = globalThis.FormData
  globalThis.FormData = window.FormData
  t.after(() => {
    globalThis.FormData = original
  })
  const save = t.mock.fn(async (_input: CreateProjectInput) => 'existing')
  const publish = t.mock.fn(async (): Promise<string | null> => null)
  const view = render(
    <IntlProvider locale='ru' defaultLocale='ru'>
      <Editor
        groups={[]}
        contact={contact}
        actions={{ save, upload, confirm: async () => false, publish }}
        draft={{
          id: 'existing',
          name: 'Проект',
          address: { formatted: 'Адрес' },
          status: 'draft',
          category: { id: 'weld', name: 'Сварочные работы' },
          budget: 120,
          beginningOfWork: 'soon',
          description: 'Описание',
          legalEntitiesOnly: true,
          photos: [
            { id: 'one', url: '/one' },
            { id: 'two', url: '/two' },
          ],
          worksheet: '{"type":"welding","needToWeld":{"fences":true}}',
        }}
      />
    </IntlProvider>
  )
  t.after(view.unmount)
  assert.equal(view.queryByLabelText('Услуга'), null)
  const checked = view.getByRole('checkbox', { name: 'Заборы' })
  assert.ok(checked instanceof window.HTMLInputElement && checked.checked)
  fireEvent.change(view.getByLabelText('Добавить фото'), {
    target: { files: [new window.File(['test'], 'invalid.txt', { type: 'text/plain' })] },
  })
  assert.match(view.getByRole('alert').textContent, /PNG/)
  fireEvent.click(view.getByRole('button', { name: 'Убрать фото 1' }))
  const button = view.getByRole('button', { name: 'Опубликовать заказ' })
  assert.ok(button instanceof window.HTMLButtonElement && button.disabled)
  fireEvent.change(view.getByLabelText('Мой бюджет'), { target: { value: '220' } })
  fireEvent.click(view.getByRole('button', { name: 'Сохранить черновик' }))
  await view.findByText('Черновик сохранён')
  assert.deepEqual(save.mock.calls.at(0)?.arguments.at(0), {
    name: 'Проект',
    address: 'Адрес',
    description: 'Описание',
    categoryId: 'weld',
    budget: 220,
    legalEntitiesOnly: true,
    beginningOfWork: 'soon',
    photos: ['two'],
    worksheet: '{"type":"welding","needToWeld":{"fences":true}}',
  })
  assert.equal(button.disabled, false)
  fireEvent.click(button)
  await view.findByRole('alert')
  assert.equal(save.mock.callCount(), 1)
  publish.mock.mockImplementation(async () => '/projects/existing')
  fireEvent.click(button)
  const link = await view.findByRole('link', { name: 'Открыть заказ' })
  assert.equal(link.getAttribute('href'), '/projects/existing')
  assert.equal(publish.mock.callCount(), 2)
  assert.equal(view.queryByRole('button', { name: 'Опубликовать заказ' }), null)
})
