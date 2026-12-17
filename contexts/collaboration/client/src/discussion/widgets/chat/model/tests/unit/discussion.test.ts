import assert           from 'node:assert/strict'
import { it }           from 'node:test'

import { toDiscussion } from '../../discussion.js'

it('keeps a discussion readable when the recipient profile or company details are missing', () => {
  const result = toDiscussion({
    id: 'chat',
    recipient: { id: 'recipient', profile: null, member: { interaction: null } },
    messages: [{ id: 'first', read: false, content: 'Hello', sendDate: null, member: null }],
  })
  assert.equal(result.recipient.id, 'recipient')
  assert.equal(result.recipient.profile.personalInformation.firstName, '')
  assert.equal(result.recipient.member, null)
  assert.equal(result.messages[0].content, 'Hello')
  assert.equal(result.messages[0].sendDate, undefined)
})
