import type { ProjectStatus } from '@collaboration/domain'
import type { ReplyStatus }   from '@collaboration/domain'
export interface Snapshot {
  projects: Array<{
    id: string
    customerId: string
    selectedReplyId?: string | null
    status: ProjectStatus
  }>
  replies: Array<{
    id: string
    projectId: string
    specialistId: string
    discussionId: string
    status: ReplyStatus
  }>
  discussions: Array<{ id: string; customerId: string; specialistId: string }>
  chats: Array<{ customerId: string; specialistId: string; discussionId: string }>
}
export abstract class Snapshots {
  abstract role(apply: () => Promise<boolean>): Promise<boolean>

  abstract order(
    id: string,
    replyId: string | undefined,
    apply: (state: Pick<Snapshot, 'discussions' | 'projects' | 'replies'>) => Promise<boolean>
  ): Promise<boolean>

  abstract chat(
    id: string,
    apply: (
      chat: Snapshot['chats'][number],
      discussion: Snapshot['discussions'][number]
    ) => Promise<boolean>
  ): Promise<boolean>

  abstract publish(apply: (state: Snapshot) => Promise<void>): Promise<boolean>
}
