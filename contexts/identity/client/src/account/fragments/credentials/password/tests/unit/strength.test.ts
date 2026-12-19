import assert       from 'node:assert/strict'
import { it }       from 'node:test'

import { strength } from '../../strength.js'

it('resets the meter when empty and does not treat repeated characters as strong', () => {
  assert.equal(strength(''), null)
  assert.equal(strength('short'), 'weak')
  assert.equal(strength('Password123!'), 'weak')
  assert.notEqual(strength('ABCABCABCABC'), 'strong')
  assert.equal(strength('violet valley telescope olive'), 'strong')
})
