import assert           from 'node:assert/strict'
import { it }           from 'node:test'

import { initialState } from '../../reducer.js'
import { reducer }      from '../../reducer.js'

it('applies each saved comment to its reply without clearing newer drafts or mutating query data', () => {
  const author = { photo: null, personalInformation: { firstName: 'A', lastName: 'B' } }
  const reply = { id: 'one', discussion: { messages: [] } }
  const second = { id: 'two', discussion: { messages: [] } }
  let state = reducer(initialState, { type: 'LOAD', replies: [reply, second] })
  state = reducer(state, { type: 'COMMENT', id: 'one', value: 'next draft' })
  state = reducer(state, { type: 'COMMENT', id: 'two', value: 'second' })
  const saved = { id: 'message', content: 'first', author }
  state = reducer(state, {
    type: 'COMMENT_SAVED',
    id: 'two',
    sent: 'second',
    result: { ...saved, id: 'other' },
  })
  state = reducer(state, { type: 'COMMENT_SAVED', id: 'one', sent: 'first', result: saved })
  state = reducer(state, { type: 'COMMENT_SAVED', id: 'one', sent: 'first', result: saved })
  assert.deepEqual(state.comments, { one: 'next draft', two: '' })
  assert.deepEqual(
    state.replies.map((r) => r.discussion.messages.map((m) => m.id)),
    [['message'], ['other']]
  )
  assert.deepEqual(reply.discussion.messages, [])
})
