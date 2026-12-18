import assert       from 'node:assert/strict'
import { it }       from 'node:test'

import { strength } from '../../strength.js'

it('resets the meter when empty and does not treat repeated characters as strong', () => {
  assert.equal(strength(''), null)
  assert.equal(strength('short'), 'weak')
  assert.equal(strength('ABCABCABCABC'), 'medium')
  assert.equal(strength('ДлинныйТекст123!'), 'strong')
})
