export interface ReplyAuthor {
  photo?: { url: string } | null
  personalInformation: { firstName: string; lastName: string }
}

export interface ReplyMessage {
  id: string
  content: string
  author: ReplyAuthor
  member?: {
    id: string
    rating?: number
    interaction: { formOfWork: string; name: string }
    specialisation?: { main?: Array<{ name: string }>; additional?: Array<{ name: string }> }
  }
}

export interface Reply {
  id: string
  status?: string
  discussion: { messages: Array<ReplyMessage> }
}

export interface ReplyFragmentProps {
  id: string
  replies?: Array<Reply>
  profile?: { type?: string; photo?: { url: string } | null }
  status?: string
  ownerName?: Partial<ReplyAuthor['personalInformation']>
}
