import type { Discussion }      from '../../interfaces.js'

import assert                   from 'node:assert/strict'
import { it }                   from 'node:test'

import { initialState }         from '../../state.js'
import { openConversation }     from '../../state.js'
import { refreshConversations } from '../../state.js'
import { clearSentDraft }       from '../../state.js'
import { editDraft }            from '../../state.js'

const openWithDraft = () => {
  const state = openConversation(initialState, { id: 'alice', name: 'Alice' })
  return editDraft(state, 'alice', 'Draft')
}

const aliceOnServer: Discussion = {
  id: 'discussion-a',
  recipient: {
    id: 'alice',
    profile: { personalInformation: { firstName: 'Alice', lastName: '' } },
  },
  messages: [{ id: 'message-a', isMine: false, read: true, content: 'From the server' }],
}

it('drops conversations and local drafts when the session ends', () => {
  const state = refreshConversations(openWithDraft(), [aliceOnServer])
  assert.deepEqual(refreshConversations(state, null), initialState)
})

it('keeps locally opened conversations and drafts across server refreshes', () => {
  const state = openWithDraft()
  const firstLoad = refreshConversations(state, [])
  const laterPoll = refreshConversations(firstLoad, [])
  assert.deepEqual(laterPoll.discussions, state.discussions)
  assert.deepEqual(laterPoll.messages, { alice: 'Draft' })
})

it('replaces the local conversation with the server record without losing its draft', () => {
  const loaded = refreshConversations(openWithDraft(), [aliceOnServer])
  assert.deepEqual(loaded.discussions, [aliceOnServer])
  assert.deepEqual(loaded.messages, { alice: 'Draft' })

  const removed = refreshConversations(loaded, [])
  assert.deepEqual(removed.discussions, [])
  assert.deepEqual(removed.messages, {})
})

it('clears only the submitted draft for the recipient after a successful send', () => {
  const first = openConversation(openWithDraft(), { id: 'bob', name: 'Bob' })
  const state = editDraft(first, 'bob', 'Unsent')
  const sent = clearSentDraft(state, 'alice', 'Draft')
  const refreshed = refreshConversations(sent, [aliceOnServer])

  assert.deepEqual(refreshed.messages, { alice: '', bob: 'Unsent' })
})

it('preserves a draft edited while the submitted text was in flight', () => {
  const edited = editDraft(openWithDraft(), 'alice', 'New')
  assert.equal(clearSentDraft(edited, 'alice', 'Draft'), edited)
})
