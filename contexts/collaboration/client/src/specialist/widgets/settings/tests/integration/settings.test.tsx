import '@testing/fragment-dom'
import '@testing/fragment-dom/hyperion'

import assert        from 'node:assert/strict'
import { it }        from 'node:test'

import { fireEvent } from '@testing-library/react'
import { render }    from '@testing-library/react'
import React         from 'react'

const { SpecialistSettings } = await import('../../view.js')
const { specialistSettings } = await import('../../model/settings.js')

it('moves a service between groups and submits company fields only for a company', (t) => {
  const item = { id: 'one', name: 'Сварочные работы' }
  const other = { id: 'two', name: 'Монтаж потолков' }
  const view = render(
    <form>
      <SpecialistSettings
        data={{
          me: {
            id: 'member',
            member: {
              id: 'member',
              description: 'Работаю с металлом',
              interaction: { formOfWork: 'company', name: 'Мастерская', numberOfEmployees: '4' },
              specialisation: { main: [item], additional: [other] },
            },
          },
          categoryGroups: { rows: [{ id: 'tools', name: 'Услуги', children: [item, other] }] },
        }}
      />
    </form>
  )
  t.after(view.unmount)
  const form = view.container.querySelector('form')
  assert.ok(form)
  const main = view.getByLabelText('Основные')
  assert.ok(main instanceof window.HTMLSelectElement)
  assert.equal(main.options[2].disabled, true)
  const before = specialistSettings(new window.FormData(form), true)
  assert.equal(before?.companyName, 'Мастерская')
  assert.deepEqual(before.additionalSpecialisation, ['two'])
  fireEvent.click(view.getByRole('button', { name: 'Убрать: Монтаж потолков' }))
  assert.equal(main.options[2].disabled, false)
  fireEvent.change(main, { target: { value: 'two' } })
  fireEvent.change(view.getByLabelText('Форма работы с заказчиками'), {
    target: { value: 'person' },
  })
  assert.deepEqual(specialistSettings(new window.FormData(form), true), {
    description: 'Работаю с металлом',
    formOfWork: 'person',
    mainSpecialisation: ['one', 'two'],
    additionalSpecialisation: [],
  })
})
