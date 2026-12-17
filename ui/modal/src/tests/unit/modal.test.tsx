import 'global-jsdom/register'

import assert        from 'node:assert/strict'
import { it }        from 'node:test'

import { render }    from '@testing-library/react'
import { fireEvent } from '@testing-library/react'
import React         from 'react'

import { Modal }     from '../../Modal.js'

it('locks the page only while open and requests dismissal only from the backdrop', (t) => {
  const close = t.mock.fn()
  const modal = (visible: boolean) => (
    <Modal visible={visible} onClose={close}>
      <button type='button'>Content</button>
    </Modal>
  )
  const view = render(modal(false))
  t.after(view.unmount)
  assert.equal(view.queryByRole('navigation'), null)
  view.rerender(modal(true))
  const backdrop = view.getByRole('navigation')
  assert.equal(document.body.hasAttribute('data-scroll-locked'), true)
  fireEvent.click(view.getByRole('button'))
  assert.equal(close.mock.callCount(), 0)
  fireEvent.click(backdrop)
  assert.equal(close.mock.callCount(), 1)
  view.rerender(modal(false))
  assert.equal(view.queryByRole('navigation'), null)
  assert.equal(document.body.hasAttribute('data-scroll-locked'), false)
})
