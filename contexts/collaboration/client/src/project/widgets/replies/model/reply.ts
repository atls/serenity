import type { ProjectRepliesQuery } from '@serenity/api/serenity/public'

type StoredReply = NonNullable<ProjectRepliesQuery['me']>['replies'][number]
type StoredMessage = StoredReply['discussion']['messages'][number]

export type ReplyAuthor = NonNullable<StoredMessage['author']>
export type ReplyMessage = Omit<StoredMessage, 'member'> & Partial<Pick<StoredMessage, 'member'>>
export type Reply = Partial<Pick<StoredReply, 'status'>> &
  Pick<StoredReply, 'id'> & {
    discussion: { messages: Array<ReplyMessage> }
  }
