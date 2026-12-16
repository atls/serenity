import '@testing/fragment-dom'
import assert             from 'node:assert/strict'
import { it }             from 'node:test'

import { act }            from '@testing-library/react'
import { hydrateRoot }    from 'react-dom/client'
import { renderToString } from 'react-dom/server'
import React              from 'react'

import { SlideDrawer }    from '../../SlideDrawer.js'

it('hydrates a signed-in page with an initially visible chat trigger, then removes the portal', async (t) => {
  const app = (
    <main>
      <SlideDrawer visible lockScroll={false}>
        <button type='button'>Chat</button>
      </SlideDrawer>
    </main>
  )
  const host = document.createElement('div')
  document.body.appendChild(host)
  t.after(() => {
    host.remove()
  })
  host.innerHTML = renderToString(app)
  assert.equal(host.querySelector('button'), null)
  const errors: Array<unknown> = []
  let root: ReturnType<typeof hydrateRoot> | undefined
  try {
    await act(async () => {
      root = hydrateRoot(host, app, {
        onRecoverableError(error) {
          errors.push(error)
        },
      })
    })
    assert.deepEqual(errors, [])
    assert.equal(document.body.querySelector('button')?.textContent, 'Chat')
  } finally {
    act(() => {
      root?.unmount()
    })
  }
  assert.equal(document.body.querySelector('button'), null)
})
