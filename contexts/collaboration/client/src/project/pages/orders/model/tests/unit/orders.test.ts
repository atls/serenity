import assert        from 'node:assert/strict'
import { it }        from 'node:test'

import { orders }    from '../../orders.js'
import { selection } from '../../orders.js'

const projects = Array.from({ length: 12 }, (_, i) => ({
  id: `P${String(i + 1).padStart(6, '0')}`,
  name: `Заказ ${i + 1}`,
  status: ['draft', 'published', 'selected', 'performed', 'completed'][i % 5],
  description: null,
  budget: 100,
  replies: [],
}))
const data = { me: { id: 'customer', projects } }

it('paginates only the verified customer and never returns another user’s records', () => {
  const first = orders('customer', data, selection({}))
  assert.equal(first?.total, 12)
  assert.equal(first.rows.length, 5)
  assert.equal(first.rows.at(0)?.id, 'P000012')
  const second = orders('customer', data, selection({ page: '2' }))
  assert.equal(second?.rows.at(0)?.id, 'P000007')
  assert.equal(orders('other', data, selection({ page: '2' })), null)
  assert.equal(orders('customer', { me: null }, selection({})), null)
  const empty = orders('next', { me: { id: 'next', projects: [] } }, selection({ page: '2' }))
  assert.equal(empty?.page, 1)
  assert.deepEqual(empty.rows, [])
})

it('filters before slicing and restricts navigation to supported pages and statuses', () => {
  const active = orders('customer', data, selection({ status: 'active', page: '999' }))
  assert.deepEqual(
    active?.rows.map((row) => row.status),
    ['performed', 'performed']
  )
  const finished = orders('customer', data, selection({ status: 'completed' }))
  assert.equal(finished?.total, 2)
  assert.deepEqual(selection({ status: 'other', page: '-2' }), { status: 'all', page: 1 })
  assert.deepEqual(selection({ status: ['active', 'completed'], page: ['1', '2'] }), {
    status: 'all',
    page: 1,
  })
  const last = orders('customer', data, selection({ page: '3' }))
  assert.equal(last?.rows.length, 2)
  assert.deepEqual(last.pages, [1, 2, 3])
})
