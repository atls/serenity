import assert       from 'node:assert/strict'
import { it }       from 'node:test'

import { step }     from '../../motion.js'
import { duration } from '../../motion.js'
import { progress } from '../../motion.js'

it('finishes the orbit at the logo in both directions before the end of the circular reveal', () => {
  assert.equal(duration, 1375)
  assert.deepEqual(progress(0), { head: 0, tail: 0, flash: 0, radius: 0 })
  assert.ok(progress(0.4).head > progress(0.4).tail)
  assert.equal(progress(0.6).head, 1)
  assert.equal(progress(0.4).radius, 0)
  assert.deepEqual(progress(1), { head: 1, tail: 1, flash: 0, radius: 1 })
})

it('switches the common control on the specified frame', () => {
  assert.equal(Math.round(step * duration), 915)
})
