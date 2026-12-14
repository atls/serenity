import type { ActiveChat } from '../discussion.interfaces.js'

import { EventEmitter }    from 'eventemitter3'

export class ChatStore extends EventEmitter {
  private chats: Map<string, boolean> = new Map()

  open(id: string) {
    this.chats.set(id, true)
    this.emit(id, true)
  }

  openChat(id: string, active: ActiveChat) {
    this.chats.set(id, true)
    this.emit(id, true, active)
  }

  close(id: string) {
    this.chats.set(id, false)
    this.emit(id, false)
  }
}
