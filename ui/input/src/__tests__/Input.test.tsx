import '@testing/fragment-dom'

import assert            from 'node:assert/strict'
import { it }            from 'node:test'

import { fireEvent }     from '@testing-library/react'
import { render }        from '@testing-library/react'
import React             from 'react'

import { ThemeProvider } from '@ui/theme'

import { Input }         from '../Input.js'
import { PriceInput }    from '../PriceInput.js'

it('handles Enter without forwarding the custom onEnter handler to the input element', (t) => {
  const onEnter = t.mock.fn()
  const onKeyPress = t.mock.fn()
  const onChange = t.mock.fn()
  const consoleError = t.mock.method(console, 'error', () => undefined)
  const view = render(
    <ThemeProvider>
      <Input aria-label='Comment' onChange={onChange} onEnter={onEnter} onKeyPress={onKeyPress} />
    </ThemeProvider>
  )
  t.after(view.unmount)
  const input = view.getByRole('textbox', { name: 'Comment' })

  fireEvent.change(input, { target: { value: 'Draft' } })
  fireEvent.keyPress(input, { key: 'a', charCode: 97 })
  assert.equal(onEnter.mock.callCount(), 0)
  fireEvent.keyPress(input, { key: 'Enter', charCode: 13 })

  assert.deepEqual(onChange.mock.calls[0]?.arguments, ['Draft'])
  assert.equal(onEnter.mock.callCount(), 1)
  assert.equal(onKeyPress.mock.callCount(), 2)
  assert.equal(consoleError.mock.callCount(), 0)
})

it('formats a price in rubles and emits its numeric value when edited or cleared', (t) => {
  const onChange = t.mock.fn()
  const view = render(
    <ThemeProvider>
      <PriceInput aria-label='Price' defaultValue={12500} onChange={onChange} />
    </ThemeProvider>
  )
  t.after(view.unmount)
  const input = view.getByRole('textbox', { name: 'Price' })

  assert.ok(input instanceof HTMLInputElement)
  assert.equal(input.value, '12 500 ₽')
  assert.equal(onChange.mock.callCount(), 0)
  fireEvent.change(input, { target: { value: '12 750 ₽' } })
  assert.equal(input.value, '12 750 ₽')
  assert.deepEqual(onChange.mock.calls.at(-1)?.arguments, [12750])

  fireEvent.change(input, { target: { value: '' } })
  assert.equal(input.value, '')
  assert.deepEqual(onChange.mock.calls.at(-1)?.arguments, [0])
})
