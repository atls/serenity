import type { Discussion } from '@ui/chat'

import assert              from 'node:assert/strict'
import { it }              from 'node:test'

import { initialState }    from '../chat.reducer.js'
import { reducer }         from '../chat.reducer.js'

const openWithDraft = () => {
  const state = reducer(initialState, { type: 'ADD', chat: { id: 'alice', name: 'Alice' } })
  return reducer(state, { type: 'CHANGE_MESSAGES', id: 'alice', value: 'Draft' })
}

const aliceOnServer: Discussion = {
  id: 'discussion-a',
  recipient: {
    id: 'alice',
    profile: { personalInformation: { firstName: 'Alice', lastName: '' } },
  },
  messages: [{ id: 'message-a', read: true, content: 'From the server' }],
}

it('keeps locally opened conversations and drafts across server refreshes', () => {
  const state = openWithDraft()
  const firstLoad = reducer(state, { type: 'LOAD', discussions: [] })
  const laterPoll = reducer(firstLoad, { type: 'LOAD', discussions: [] })
  assert.deepEqual(laterPoll.discussions, state.discussions)
  assert.deepEqual(laterPoll.messages, { alice: 'Draft' })
})

it('replaces the local conversation with the server record without losing its draft', () => {
  const loaded = reducer(openWithDraft(), { type: 'LOAD', discussions: [aliceOnServer] })
  assert.deepEqual(loaded.discussions, [aliceOnServer])
  assert.deepEqual(loaded.messages, { alice: 'Draft' })

  const removed = reducer(loaded, { type: 'LOAD', discussions: [] })
  assert.deepEqual(removed.discussions, [])
  assert.deepEqual(removed.messages, {})
})
