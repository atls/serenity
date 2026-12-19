import 'global-jsdom/register'
import '../../../../tests/hyperion.js'
import assert        from 'node:assert/strict'
import { it }        from 'node:test'

import { act }       from '@testing-library/react'
import { fireEvent } from '@testing-library/react'
import { render }    from '@testing-library/react'
import { useState }  from 'react'
import React         from 'react'

import { media }     from '@serenity/theme/tokens'

const { EmailInput } = await import('../../view.js')
const name = 'traits.email'
function Registration() {
  const [value, setValue] = useState('')
  return (
    <form>
      <EmailInput
        id='email'
        name={name}
        labels={{ email: 'Email', mailbox: 'Mailbox', domain: 'Domain' }}
        value={value}
        submission={<input type='hidden' name={name} value={value} />}
        onValueChange={setValue}
        onBlur={() => undefined}
      />
    </form>
  )
}
it('submits one address after pasting, editing and switching layouts', (t) => {
  const original = Object.getOwnPropertyDescriptor(window, 'matchMedia')
  const screen = Object.assign(new window.EventTarget(), { matches: true })
  Object.defineProperty(window, 'matchMedia', {
    configurable: true,
    value: (query: string) => {
      assert.equal(query, media.mobile)
      return screen
    },
  })
  t.after(() => {
    if (original) Object.defineProperty(window, 'matchMedia', original)
    else Reflect.deleteProperty(window, 'matchMedia')
  })
  const view = render(<Registration />)
  t.after(view.unmount)
  const form = view.container.querySelector('form')
  assert.ok(form)
  const values = () => new window.FormData(form).getAll(name)
  fireEvent.change(view.getByLabelText('Mailbox'), { target: { value: 'mail@example.org' } })
  assert.equal(view.getByLabelText('Domain'), document.activeElement)
  assert.deepEqual(values(), ['mail@example.org'])
  fireEvent.change(view.getByLabelText('Domain'), { target: { value: 'example.test' } })
  act(() => {
    screen.matches = false
    screen.dispatchEvent(new window.Event('change'))
  })
  assert.equal(view.getByDisplayValue('mail@example.test'), view.getByLabelText('Email'))
  assert.deepEqual(values(), ['mail@example.test'])
  act(() => {
    screen.matches = true
    screen.dispatchEvent(new window.Event('change'))
  })
  assert.deepEqual(values(), ['mail@example.test'])
})
