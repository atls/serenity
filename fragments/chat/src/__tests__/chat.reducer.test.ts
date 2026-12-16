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

it('drops conversations and local drafts when the session ends', () => {
  const state = reducer(openWithDraft(), { type: 'LOAD', discussions: [aliceOnServer] })
  assert.deepEqual(reducer(state, { type: 'SIGN_OUT' }), initialState)
})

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

it('clears only the submitted draft for the recipient after a successful send', () => {
  const first = reducer(openWithDraft(), { type: 'ADD', chat: { id: 'bob', name: 'Bob' } })
  const state = reducer(first, { type: 'CHANGE_MESSAGES', id: 'bob', value: 'Unsent' })
  const sent = reducer(state, { type: 'MESSAGE_SENT', id: 'alice', value: 'Draft' })
  const refreshed = reducer(sent, { type: 'LOAD', discussions: [aliceOnServer] })

  assert.deepEqual(refreshed.messages, { alice: '', bob: 'Unsent' })
})

it('preserves a draft edited while the submitted text was in flight', () => {
  const edited = reducer(openWithDraft(), { type: 'CHANGE_MESSAGES', id: 'alice', value: 'New' })
  assert.equal(reducer(edited, { type: 'MESSAGE_SENT', id: 'alice', value: 'Draft' }), edited)
})
