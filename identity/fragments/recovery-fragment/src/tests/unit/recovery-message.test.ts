import assert              from 'node:assert/strict'
import { it }              from 'node:test'

import { recoveryMessage } from '../../recovery-message.js'

it('distinguishes expired and already consumed Kratos links from unrelated failures', () => {
  assert.equal(recoveryMessage([]), null)
  for (const id of [4060004, 4060005]) {
    assert.equal(recoveryMessage([{ id, type: 'error' }]), 'invalid')
  }
  assert.equal(
    recoveryMessage([
      { id: 1, type: 'error' },
      { id: 2, type: 'info' },
    ]),
    'error'
  )
  assert.equal(recoveryMessage([{ id: 2, type: 'info' }]), 'sent')
})
