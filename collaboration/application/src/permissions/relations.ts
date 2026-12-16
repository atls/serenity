import type { Chat }       from '@collaboration/persistence'
import type { Discussion } from '@collaboration/persistence'
import type { Project }    from '@collaboration/persistence'
import type { Reply }      from '@collaboration/persistence'

import { ProjectStatus }   from '@collaboration/domain'
import { ReplyStatus }     from '@collaboration/domain'

export type Role = 'customer' | 'specialist'

export interface Relation {
  namespace: 'Discussion' | 'Marketplace' | 'Project' | 'Reply'
  object: string
  relation: string
  subject_id?: string
  subject_set?: { namespace: string; object: string; relation: string }
}

export const prefix = 'serenity:'
export const marketplace = `${prefix}platform`

export const marketplaceRole = (id: string, role: Role) =>
  ({
    namespace: 'Marketplace',
    object: marketplace,
    relation: role === 'customer' ? 'customers' : 'specialists',
    subject_id: id,
  }) satisfies Relation

export const projectOwner = (project: Pick<Project, 'customerId' | 'id'>) =>
  ({
    namespace: 'Project',
    object: prefix + project.id,
    relation: 'owner',
    subject_id: project.customerId,
  }) satisfies Relation

export const orderRelations = (
  roles: ReadonlyMap<string, Role>,
  projects: Array<Pick<Project, 'customerId' | 'id' | 'selectedReplyId' | 'status'>>,
  replies: Array<Pick<Reply, 'discussionId' | 'id' | 'projectId' | 'specialistId' | 'status'>>,
  discussions: Array<Pick<Discussion, 'customerId' | 'id' | 'specialistId'>>,
  chats: Array<Pick<Chat, 'customerId' | 'discussionId' | 'specialistId'>>
): Array<Relation> => {
  const tuples: Array<Relation> = []
  const owners = new Map(
    projects
      .filter((project) => roles.get(project.customerId) === 'customer')
      .map((project) => [project.id, project])
  )
  const threads = new Map(discussions.map((discussion) => [discussion.id, discussion]))

  for (const [id, role] of roles) tuples.push(marketplaceRole(id, role))
  for (const project of owners.values()) {
    const object = prefix + project.id
    tuples.push(projectOwner(project))
    if (project.status === ProjectStatus.published) {
      tuples.push({
        namespace: 'Project',
        object,
        relation: 'marketplace',
        subject_set: { namespace: 'Marketplace', object: marketplace, relation: '' },
      })
    }
  }

  const participants = (id: string, customer: string, specialist: string) => {
    const thread = threads.get(id)
    if (thread?.customerId !== customer || thread.specialistId !== specialist) return
    for (const subject of [customer, specialist]) {
      tuples.push({
        namespace: 'Discussion',
        object: prefix + id,
        relation: 'participants',
        subject_id: subject,
      })
    }
  }

  for (const reply of replies) {
    const project = owners.get(reply.projectId)
    if (!project || roles.get(reply.specialistId) !== 'specialist') continue
    const object = prefix + reply.id
    tuples.push({ namespace: 'Reply', object, relation: 'author', subject_id: reply.specialistId })
    tuples.push({
      namespace: 'Reply',
      object,
      relation: 'project',
      subject_set: { namespace: 'Project', object: prefix + project.id, relation: '' },
    })
    if (
      project.status === ProjectStatus.selected &&
      project.selectedReplyId === reply.id &&
      reply.status === ReplyStatus.chosen
    ) {
      tuples.push({
        namespace: 'Project',
        object: prefix + project.id,
        relation: 'selected',
        subject_id: reply.specialistId,
      })
    }
    participants(reply.discussionId, project.customerId, reply.specialistId)
  }

  for (const chat of chats) {
    if (
      roles.get(chat.customerId) === 'customer' &&
      roles.get(chat.specialistId) === 'specialist'
    ) {
      participants(chat.discussionId, chat.customerId, chat.specialistId)
    }
  }
  return tuples
}
