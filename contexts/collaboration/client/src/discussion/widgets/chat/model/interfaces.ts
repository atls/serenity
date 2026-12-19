export interface Discussion {
  id: string
  recipient: {
    id: string
    profile: {
      photo?: { url: string } | null
      personalInformation: { firstName: string; lastName: string }
    }
    member?: { interaction: { formOfWork: string; name: string | null } | null } | null
  }
  messages: Array<{
    id: string
    read: boolean
    content: string
    sendDate?: Date | string
    isMine: boolean
  }>
}

export interface ActiveChat {
  firstName?: string
  lastName?: string
  id?: string
  name?: string
  photo?: string | null
}
