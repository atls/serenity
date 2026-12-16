import assert       from 'node:assert/strict'
import { it }       from 'node:test'

import { incoming } from '../../incoming.js'

const offer = (id: string) => ({
  id,
  status: 'new',
  discussion: {
    recipient: {
      id,
      profile: {
        type: 'specialist',
        personalInformation: { firstName: id, lastName: '' },
        photo: null,
      },
      member: null,
      portfolio: [],
    },
    messages: [{ content: 'First' }, { content: 'Follow-up' }],
  },
})
const project = {
  id: 'P1',
  name: 'Painting',
  status: 'published',
  replies: [offer('first'), offer('second')],
}
const result = { me: { id: 'customer', projects: [project] } }
it('does not disclose other users, unrelated orders or drafts', () => {
  assert.equal(incoming('other', 'P1', result), null)
  assert.equal(incoming('customer', 'P2', result), null)
  assert.equal(incoming('customer', 'P1', { me: null }), null)
  assert.equal(
    incoming('customer', 'P1', {
      me: { id: 'customer', projects: [{ ...project, status: 'draft' }] },
    }),
    null
  )
})
it('uses only the selected order and keeps its first proposals distinct across refreshes', () => {
  const response = {
    me: {
      id: 'customer',
      projects: [
        { ...project, id: 'P2', replies: [] },
        { ...project, replies: [...project.replies, offer('first')] },
      ],
    },
  }
  const list = incoming('customer', 'P1', response)
  assert.ok(list)
  assert.deepEqual(
    list.replies.map((r) => [r.author.id, r.proposal]),
    [
      ['first', 'First'],
      ['second', 'First'],
    ]
  )
  assert.deepEqual(incoming('customer', 'P1', response), list)
  assert.deepEqual(incoming('customer', 'P2', response)?.replies, [])
})
