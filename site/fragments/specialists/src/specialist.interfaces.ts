export interface Specialist {
  id: string
  specialisation: { main: Array<{ name: string }>; additional: Array<{ name: string }> }
  description?: string
  interaction: { formOfWork: string; name: string }
  profile: {
    photo?: { url: string } | null
    personalInformation: { firstName: string; lastName: string }
  }
  portfolio: Array<{ name: string; images: Array<{ id: string; url: string }> }>
  rating: number
}
