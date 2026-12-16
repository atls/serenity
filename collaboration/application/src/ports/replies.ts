import type { Reply } from '@collaboration/domain'

export interface Replies {
  getById: (id: string | null | undefined) => Promise<Reply>
  save: (reply: Reply) => Promise<void>
}
