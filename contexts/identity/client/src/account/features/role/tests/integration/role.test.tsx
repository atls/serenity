import '@testing/fragment-dom'
import '@testing/fragment-dom/hyperion'

import assert             from 'node:assert/strict'
import { it }             from 'node:test'

import { FlowProvider }   from '@atls/next-identity-integration'
import { ValuesProvider } from '@atls/next-identity-integration'
import { ValuesStore }    from '@atls/next-identity-integration'
import { fireEvent }      from '@testing-library/react'
import { render }         from '@testing-library/react'
import { IntlProvider }   from 'react-intl'
import React              from 'react'

const { RoleChoice, useRoleChoice } = await import('../../index.js')

const Form = ({ save }: { save: () => void }) => {
  const role = useRoleChoice()
  return (
    <>
      <RoleChoice {...role} />
      <button
        type='button'
        onClick={() => {
          if (role.validate()) save()
        }}
      >
        Save
      </button>
    </>
  )
}

it('requires a choice and submits the value through the active Kratos flow', (t) => {
  const values = new ValuesStore()
  const save = t.mock.fn()
  const view = render(
    <IntlProvider locale='ru' defaultLocale='ru'>
      <FlowProvider
        value={{
          loading: false,
          flow: {
            id: 'registration',
            type: 'browser',
            state: 'choose_method',
            issued_at: '2026-01-01T00:00:00Z',
            expires_at: '2026-01-01T00:10:00Z',
            request_url: 'https://accounts.example.test/registration',
            ui: { action: 'https://accounts.example.test/registration', method: 'POST', nodes: [] },
          },
        }}
      >
        <ValuesProvider value={values}>
          <Form save={save} />
        </ValuesProvider>
      </FlowProvider>
    </IntlProvider>
  )
  t.after(view.unmount)
  assert.equal(view.getAllByRole('radio').length, 2)
  assert.equal(view.queryByRole('radio', { checked: true }), null)
  fireEvent.click(view.getByRole('button'))
  assert.equal(save.mock.callCount(), 0)
  assert.ok(view.getByRole('alert'))
  fireEvent.click(view.getByRole('radio', { name: 'Я исполнитель' }))
  assert.equal(view.queryByRole('alert'), null)
  assert.equal(values.getValue('traits.role'), 'specialist')
  fireEvent.click(view.getByRole('radio', { name: 'Я заказчик' }))
  assert.equal(values.getValue('traits.role'), 'customer')
  fireEvent.click(view.getByRole('button'))
  assert.equal(save.mock.callCount(), 1)
})
