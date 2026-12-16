import '@testing/fragment-dom'
import '@testing/fragment-dom/hyperion'

import type { Flow }      from '@atls/next-identity-integration'

import assert             from 'node:assert/strict'
import { it }             from 'node:test'

import { FlowProvider }   from '@atls/next-identity-integration'
import { SubmitProvider } from '@atls/next-identity-integration'
import { ValuesProvider } from '@atls/next-identity-integration'
import { ValuesStore }    from '@atls/next-identity-integration'
import { fireEvent }      from '@testing-library/react'
import { render }         from '@testing-library/react'
import { IntlProvider }   from 'react-intl'
import React              from 'react'

const { SecurityFragment } = await import('../../fragment.js')

it('keeps account email and role changes on the Kratos form, separate from the Cabinet profile', (t) => {
  const values = new ValuesStore()
  const flow: Flow = {
    id: 'settings-fixture',
    type: 'browser',
    state: 'choose_method',
    issued_at: '2026-01-01T00:00:00Z',
    expires_at: '2026-01-01T00:10:00Z',
    request_url: 'https://accounts.example.test/profile/settings',
    ui: {
      action: 'https://accounts.example.test/kratos/self-service/settings',
      method: 'POST',
      nodes: [
        {
          type: 'input',
          group: 'profile',
          attributes: {
            node_type: 'input',
            name: 'traits.email',
            type: 'email',
            value: 'fixture@example.invalid',
            disabled: false,
            required: true,
          },
          messages: [],
          meta: {},
        },
      ],
    },
  }
  values.setFromFlow(flow)
  const submit = t.mock.fn()
  const view = render(
    <IntlProvider locale='ru' defaultLocale='ru'>
      <FlowProvider value={{ flow, loading: false }}>
        <ValuesProvider value={values}>
          <SubmitProvider value={{ submitting: false, onSubmit: submit }}>
            <SecurityFragment />
          </SubmitProvider>
        </ValuesProvider>
      </FlowProvider>
    </IntlProvider>
  )
  t.after(view.unmount)
  assert.equal(view.getByRole('link', { name: 'Назад' }).getAttribute('href'), '/auth/login')
  assert.equal(view.getByRole('textbox').getAttribute('autocomplete'), 'email')
  assert.equal(view.getByRole('textbox').getAttribute('aria-label'), 'Введите новую почту')
  const save = view.getByRole('button', { name: 'Сохранить' })
  fireEvent.click(save)
  assert.equal(submit.mock.callCount(), 0)
  fireEvent.click(view.getByRole('radio', { name: 'Я исполнитель' }))
  fireEvent.change(view.getByRole('textbox'), { target: { value: 'updated@example.invalid' } })
  fireEvent.click(save)
  assert.equal(submit.mock.callCount(), 1)
  assert.equal(values.getValue('traits.email'), 'updated@example.invalid')
  assert.equal(values.getValue('traits.role'), 'specialist')
  assert.deepEqual(submit.mock.calls[0]?.arguments, [{ method: 'profile' }])
})
