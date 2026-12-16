import assert        from 'node:assert/strict'
import { it }        from 'node:test'

import { replies }   from '../../replies.js'
import { selection } from '../../replies.js'
import { link }      from '../../replies.js'

const offer = (status: string, projectStatus: string, index = 1) => ({
  id: `reply-${index}`,
  status,
  project: {
    id: `P${index}`,
    name: 'Order',
    description: 'Paint',
    budget: 500,
    status: projectStatus,
  },
  discussion: { messages: [{ content: 'First' }, { content: 'Last' }] },
})
const data = {
  me: {
    id: 'me',
    replies: [
      offer('new', 'published'),
      offer('candidate', 'published', 2),
      offer('chosen', 'selected', 3),
      offer('rejected', 'published', 4),
      offer('denied', 'published', 5),
      offer('performed', 'performed', 6),
      offer('completed', 'completed', 7),
      offer('new', 'completed', 8),
    ].reverse(),
  },
}
it('rejects a reply list belonging to another session and distinguishes failure from no replies', () => {
  assert.equal(replies('other', data, selection({})), null)
  assert.equal(replies('me', { me: null }, selection({})), null)
  assert.equal(replies('me', undefined, selection({})), null)
  const empty = replies('me', { me: { id: 'me', replies: [] } }, selection({ page: '40' }))
  assert.deepEqual(empty?.rows, [])
  assert.equal(empty.page, 1)
})
it('filters by the actual response and project before paging and links back to the same order', () => {
  const completed = replies('me', data, selection({ status: 'completed', page: '9' }))
  assert.deepEqual(completed?.rows.map((r) => r.state).sort(), [
    'closed',
    'completed',
    'denied',
    'rejected',
  ])
  const active = replies('me', data, selection({ status: 'active' }))
  assert.deepEqual(
    active?.rows.map((r) => r.state),
    ['performed']
  )
  const first = replies('me', data, selection({}))
  assert.equal(first?.rows.length, 5)
  assert.deepEqual(first.pages, [1, 2])
  const last = replies('me', data, selection({ page: '2' }))
  assert.ok(last)
  assert.deepEqual(
    last.rows.map((r) => r.state),
    ['chosen', 'candidate', 'new']
  )
  assert.equal(last.rows[0].project.id, 'P3')
  assert.equal(last.rows[0].latest, 'Last')
  assert.equal(last.rows[0].count, 2)
})
it('keeps only known statuses and page numbers in return links', () => {
  assert.deepEqual(selection({ status: ['active', 'completed'], page: ['1', '2'] }), {
    status: 'all',
    page: 1,
  })
  assert.deepEqual(selection({ status: 'bad', page: '1&user=other' }), { status: 'all', page: 1 })
  assert.equal(link('all'), '/replies')
  assert.equal(link('completed', 2), '/replies?status=completed&page=2')
})
