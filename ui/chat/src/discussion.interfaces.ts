export interface Discussion {
  id: string
  recipient: {
    id: string
    profile: {
      photo?: { url: string } | null
      personalInformation: { firstName: string; lastName: string }
    }
    member?: { interaction: { formOfWork: string; name: string } } | null
  }
  messages: Array<{
    id: string
    read: boolean
    content: string
    sendDate?: Date | string
    member?: { id: string } | null
  }>
}

export interface ActiveChat {
  firstName?: string
  lastName?: string
  id?: string
  name?: string
  photo?: string | null
}
