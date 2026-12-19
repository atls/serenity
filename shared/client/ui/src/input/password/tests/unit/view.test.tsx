import 'global-jsdom/register'
import '../../../../tests/hyperion.js'
import assert     from 'node:assert/strict'
import { it }     from 'node:test'

import { render } from '@testing-library/react'
import React      from 'react'
const { PasswordInput } = await import('../../../index.js')

it('updates the same field and live region without deriving its level from the input', (t) => {
  const props = {
    placeholder: 'Password',
    showLabel: 'Show',
    hideLabel: 'Hide',
    defaultValue: 'example',
  }
  const view = render(<PasswordInput {...props} feedback={null} />)
  t.after(view.unmount)
  const field = view.getByLabelText('Password')
  const status = view.getByRole('status')
  assert.equal(status.textContent, '')
  for (const level of ['weak', 'medium', 'strong'] as const) {
    view.rerender(<PasswordInput {...props} feedback={{ level, label: level }} />)
    assert.equal(view.getByRole('status'), status)
    assert.equal(status.textContent, level)
    assert.equal(view.container.querySelector('[data-level]')?.getAttribute('data-level'), level)
    assert.equal(view.getByLabelText('Password'), field)
  }
  view.rerender(<PasswordInput {...props} feedback={null} />)
  assert.equal(status.textContent, '')
  assert.equal(view.container.querySelector('[data-level]'), null)
  view.rerender(<PasswordInput {...props} />)
  assert.equal(view.queryByRole('status'), null)
})
