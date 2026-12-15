import '@testing/fragment-dom'
import '@testing/fragment-dom/hyperion'

import assert        from 'node:assert/strict'
import { it }        from 'node:test'

import { act }       from '@testing-library/react'
import { fireEvent } from '@testing-library/react'
import { render }    from '@testing-library/react'
import React         from 'react'

const { Search } = await import('../../index.js')

it('keeps newer input and its debounce when the submitted search reaches the URL', (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] })
  const onSearch = t.mock.fn()
  const field = (query: string) => (
    <Search placeholder='Search' defaultValue={query} onSearch={onSearch} />
  )
  const view = render(field(''))
  t.after(view.unmount)
  const input = view.getByLabelText('Search')
  const advance = (ms: number) => {
    act(() => {
      t.mock.timers.tick(ms)
    })
  }

  fireEvent.change(input, { target: { value: 'floor' } })
  advance(500)
  assert.deepEqual(onSearch.mock.calls[0]?.arguments, ['floor'])
  fireEvent.change(input, { target: { value: 'flooring' } })
  advance(200)
  view.rerender(field('floor'))
  assert.equal(view.getByDisplayValue('flooring'), input)
  advance(300)
  assert.deepEqual(onSearch.mock.calls[1]?.arguments, ['flooring'])

  view.rerender(field('flooring'))
  fireEvent.change(input, { target: { value: 'paint' } })
  view.rerender(field('floor'))
  assert.equal(view.getByDisplayValue('floor'), input)
  advance(500)
  assert.equal(onSearch.mock.callCount(), 2)
})

it('submits a cleared field even if the previous query is still in flight', (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] })
  const onSearch = t.mock.fn()
  const view = render(<Search placeholder='Search' onSearch={onSearch} />)
  t.after(view.unmount)
  const input = view.getByLabelText('Search')
  fireEvent.change(input, { target: { value: 'floor' } })
  act(() => {
    t.mock.timers.tick(500)
  })
  fireEvent.change(input, { target: { value: '' } })
  act(() => {
    t.mock.timers.tick(500)
  })
  assert.equal(onSearch.mock.callCount(), 2)
  assert.deepEqual(onSearch.mock.calls[0]?.arguments, ['floor'])
  assert.deepEqual(onSearch.mock.calls[1]?.arguments, [''])
})
