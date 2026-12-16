import '@testing/fragment-dom'
import '@testing/fragment-dom/hyperion'

import type { Flow }      from '@atls/next-identity-integration'

import assert             from 'node:assert/strict'
import { it }             from 'node:test'

import { FlowProvider }   from '@atls/next-identity-integration'
import { SubmitProvider } from '@atls/next-identity-integration'
import { ValuesProvider } from '@atls/next-identity-integration'
import { ValuesStore }    from '@atls/next-identity-integration'
import { IntlProvider }   from 'react-intl'
import React              from 'react'

import { renderFragment } from '@testing/fragment-dom'

const { LoginFragment } = await import('../../fragment.js')

const created = '2026-01-01T00:00:00Z'
const flow: Flow = {
  id: 'login-fixture',
  type: 'browser',
  state: 'choose_method',
  issued_at: created,
  expires_at: '2026-01-01T00:10:00Z',
  request_url: 'https://accounts.example.test/kratos/self-service/login/browser',
  ui: {
    action: 'https://accounts.example.test/kratos/self-service/login?flow=login-fixture',
    method: 'POST',
    nodes: [
      {
        type: 'input',
        group: 'default',
        attributes: {
          node_type: 'input',
          name: 'csrf_token',
          type: 'hidden',
          disabled: false,
          value: 'fixture',
        },
        messages: [],
        meta: {},
      },
      {
        type: 'input',
        group: 'password',
        attributes: {
          node_type: 'input',
          name: 'identifier',
          type: 'text',
          disabled: false,
          required: true,
        },
        messages: [],
        meta: {},
      },
      {
        type: 'input',
        group: 'password',
        attributes: {
          node_type: 'input',
          name: 'password',
          type: 'password',
          disabled: false,
          required: true,
        },
        messages: [],
        meta: {},
      },
      {
        type: 'input',
        group: 'password',
        attributes: {
          node_type: 'input',
          name: 'method',
          type: 'submit',
          disabled: false,
          value: 'password',
        },
        messages: [],
        meta: {},
      },
    ],
  },
}

it('renders the identifier and current-password fields from a Kratos browser login flow', (t) => {
  const values = new ValuesStore()
  values.setFromFlow(flow)
  const fragment = renderFragment(
    t,
    <IntlProvider
      locale='ru'
      defaultLocale='ru'
      messages={{
        'account.access.back': 'Вернуться',
        '@identity/login-fragment.login': 'Учётная запись',
      }}
    >
      <FlowProvider value={{ flow, loading: false }}>
        <ValuesProvider value={values}>
          <SubmitProvider value={{ submitting: false, onSubmit: () => undefined }}>
            <LoginFragment back='/' registration='/auth/registration' />
          </SubmitProvider>
        </ValuesProvider>
      </FlowProvider>
    </IntlProvider>
  )

  const identifier = fragment.querySelector('input[name="identifier"]')
  const password = fragment.querySelector('input[name="password"]')
  assert.equal(fragment.querySelector('a[aria-label="Вернуться"]')?.getAttribute('href'), '/')
  assert.equal(identifier?.getAttribute('aria-label'), 'Учётная запись')
  assert.equal(identifier.getAttribute('autocomplete'), 'username')
  assert.equal(password?.getAttribute('autocomplete'), 'current-password')
  assert.equal(fragment.querySelector('input[name="password_identifier"]'), null)
  assert.equal(values.getValue('csrf_token'), 'fixture')
})
