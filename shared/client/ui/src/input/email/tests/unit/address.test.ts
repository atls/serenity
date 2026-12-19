import assert           from 'node:assert/strict'
import { it }           from 'node:test'

import { editAddress }  from '../../address.js'
import { splitAddress } from '../../address.js'
it('preserves partial input without guessing a domain', () => {
  assert.equal(editAddress('', 'mailbox', 'a+b'), 'a+b@')
  assert.equal(editAddress('a+b@', 'domain', 'example.org'), 'a+b@example.org')
  assert.equal(editAddress('a+b@', 'mailbox', ''), '')
  assert.deepEqual(splitAddress('@example.org'), { mailbox: '', domain: 'example.org' })
})
it('replaces both parts on paste without silently removing an extra separator', () => {
  assert.equal(editAddress('ab@cd', 'domain', 'x@y.z'), 'x@y.z')
  assert.equal(editAddress('ab@cd', 'mailbox', 'x@y.z'), 'x@y.z')
  assert.equal(splitAddress('a@b@c').domain, 'b@c')
})
