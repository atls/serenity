import { AggregateRoot } from './AggregateRoot.js'

export class Message extends AggregateRoot {
  discussionId: string

  authorId: string

  content: string

  sendDate: number | null

  read: boolean = false

  constructor(uuid: string, discussionId: string, authorId: string, content: string) {
    super(uuid)

    this.discussionId = discussionId
    this.authorId = authorId
    this.content = content
    this.sendDate = new Date().getTime()
  }
}
