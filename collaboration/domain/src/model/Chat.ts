import { randomUUID }    from 'node:crypto'

import { ChatCreated }   from '../events/index.js'
import { AggregateRoot } from './AggregateRoot.js'

export class Chat extends AggregateRoot {
  customerId: string

  specialistId: string

  discussionId: string

  static create(customerId: string, specialistId: string, discussionId: string) {
    const chat = new Chat(randomUUID())

    chat.when(new ChatCreated(chat.id, customerId, specialistId, discussionId))

    return chat
  }

  protected whenChatCreated(event: ChatCreated): void {
    this.customerId = event.customerId
    this.specialistId = event.specialistId
    this.discussionId = event.discussionId
  }
}
