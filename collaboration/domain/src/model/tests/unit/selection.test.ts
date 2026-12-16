import assert            from 'node:assert/strict'
import { it }            from 'node:test'

import { Project }       from '../../index.js'
import { Reply }         from '../../index.js'
import { ReplyStatus }   from '../../index.js'
import { ProjectStatus } from '../../index.js'

function selection() {
  const project = new Project('project')
  project.publish()
  const reply = Reply.create(project.id, 'selected', 'discussion')
  project.chooseSpecialist(reply)
  return { project, reply }
}

it('only the selected specialist can accept the current selection', () => {
  const { project, reply } = selection()
  const other = Reply.create(project.id, 'other', 'another')
  other.changeStatus(ReplyStatus.chosen)
  const versions = [project.version, reply.version, other.version]
  assert.equal(project.confirmReply(reply, 'other'), false)
  assert.equal(project.rejectReply(other, 'other'), false)
  assert.deepEqual([project.version, reply.version, other.version], versions)
  assert.equal(project.confirmReply(reply, 'selected'), true)
  assert.equal(project.status, ProjectStatus.performed)
  assert.equal(reply.status, ReplyStatus.performed)
  assert.equal(project.rejectReply(reply, 'selected'), false)
})

it('declining reopens the project and invalidates the previous choice', () => {
  const { project, reply } = selection()
  assert.equal(project.rejectReply(reply, 'other'), false)
  assert.equal(project.rejectReply(reply, 'selected'), true)
  assert.equal(project.status, ProjectStatus.published)
  assert.equal(project.selectedReplyId, null)
  assert.equal(reply.status, ReplyStatus.rejected)
  assert.equal(project.confirmReply(reply, 'selected'), false)
})
