import assert       from 'node:assert/strict'
import { it }       from 'node:test'

import { paginate } from '../../pagination.js'

it('keeps the edges and only the active page and its neighbours in the middle', () => {
  assert.deepEqual(paginate(50, 1).pages, [1, 2, 10])
  assert.deepEqual(paginate(50, 5).pages, [1, 4, 5, 6, 10])
  assert.deepEqual(paginate(50, 10).pages, [1, 9, 10])
})
it('clamps the active page after a shorter response without dropping the remaining items', () => {
  assert.deepEqual(paginate(7, 9), { current: 2, offset: 5, end: 7, pages: [1, 2] })
  assert.deepEqual(paginate(0, 1).pages, [])
})
