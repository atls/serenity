import assert          from 'node:assert/strict'
import { it }          from 'node:test'

import { profileRole } from '../../profile-role.js'

it('does not infer an account role from an address or subscription', () => {
  assert.equal(profileRole(undefined, { email: 'specialist@example.test', account: 'pro' }), '')
  assert.equal(profileRole({ type: 'admin' }, { role: 'pro' }), '')
  assert.equal(profileRole({}, { role: 'customer', email: 'specialist@example.test' }), 'customer')
  assert.equal(profileRole(undefined, { role: 'specialist', account: 'free' }), 'specialist')
})

it('preserves the role of an existing profile ahead of new account traits', () => {
  assert.equal(profileRole({ type: 'specialist' }, { role: 'customer' }), 'specialist')
  assert.equal(profileRole({ type: 'customer' }, { role: 'specialist' }), 'customer')
})
