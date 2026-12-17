import 'global-jsdom/register'

import assert        from 'node:assert/strict'
import { it }        from 'node:test'

import { act }       from '@testing-library/react'
import { fireEvent } from '@testing-library/react'
import { render }    from '@testing-library/react'
import React         from 'react'

import DragDrawer    from '../../DragDrawer.js'

it('keeps content during exit and restores touch tracking when reopened', (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] })
  const onDrag = t.mock.fn()
  const onOpen = t.mock.fn()
  const drawer = (open: boolean) => (
    <DragDrawer disable={false} open={open} onDrag={onDrag} onOpen={onOpen}>
      <button type='button'>Menu item</button>
    </DragDrawer>
  )
  const view = render(drawer(false))
  t.after(view.unmount)
  const menuItem = () => view.getByRole('button', { name: 'Menu item' })
  const drag = () => {
    const start = [{ pageY: 0, clientX: 0, clientY: 0 }]
    const move = [{ pageY: 40, clientX: 0, clientY: 40 }]
    fireEvent.touchStart(menuItem(), { touches: start, changedTouches: start })
    fireEvent.touchMove(menuItem(), { touches: move, changedTouches: move })
  }

  assert.equal(view.queryByRole('button'), null)
  view.rerender(drawer(true))
  drag()
  assert.equal(onDrag.mock.callCount(), 1)

  view.rerender(drawer(false))
  assert.equal(menuItem().isConnected, true)
  drag()
  assert.equal(onDrag.mock.callCount(), 1)
  act(() => {
    t.mock.timers.tick(100)
  })

  view.rerender(drawer(true))
  act(() => {
    t.mock.timers.tick(300)
  })
  drag()
  assert.equal(onDrag.mock.callCount(), 2)
  assert.equal(onOpen.mock.callCount(), 2)

  view.rerender(drawer(false))
  act(() => {
    t.mock.timers.tick(300)
  })
  assert.equal(view.queryByRole('button'), null)
})
