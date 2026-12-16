import assert                         from 'node:assert/strict'
import { it }                         from 'node:test'

import { PortfolioAccessDeniedError } from '../../errors/access-denied.js'
import { Portfolio }                  from '../../portfolio.js'

it('keeps the identity, ownership and image order of each portfolio revision', () => {
  const input = { id: 'work', userId: 'owner', name: 'Design', images: ['first', 'second'] }
  const entry = Portfolio.create(input)
  assert.throws(() => entry.edit({ ...input, userId: 'other' }), PortfolioAccessDeniedError)
  assert.throws(() => entry.edit({ ...input, id: 'other' }), PortfolioAccessDeniedError)
  input.images.reverse()
  const next = entry.edit(input)
  assert.equal(next.version, 2)
  assert.deepEqual(next.images, ['second', 'first'])
  assert.deepEqual(entry.images, ['first', 'second'])
})
