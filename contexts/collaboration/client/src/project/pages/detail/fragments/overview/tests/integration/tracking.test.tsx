import '@testing/fragment-dom'
import assert         from 'node:assert/strict'
import { it }         from 'node:test'

import { render }     from '@testing-library/react'
import { StrictMode } from 'react'
import React          from 'react'

import { Track }      from '../../track.js'

it('records each displayed order once across effect replays and removes abandoned scripts', async (t) => {
  const script = () => Array.from(document.head.querySelectorAll('script[src*="/track/"]'))
  const append = t.mock.method(document.head, 'appendChild')
  const page = (id: string) => (
    <StrictMode>
      <Track id={id} />
    </StrictMode>
  )
  const view = render(page('P000001'))
  t.after(view.unmount)
  view.rerender(page('P000001'))
  await Promise.resolve()
  assert.equal(append.mock.callCount(), 1)
  assert.equal(script().length, 1)
  view.rerender(page('P000002'))
  await Promise.resolve()
  assert.equal(append.mock.callCount(), 2)
  assert.equal(script().length, 1)
  assert.match(script()[0].getAttribute('src') ?? '', /resource=P000002$/)
  view.unmount()
  assert.equal(script().length, 0)
})
