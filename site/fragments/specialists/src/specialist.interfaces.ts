export interface Specialist {
  id: string
  specialisation: { main: { name: string }[]; additional: { name: string }[] }
  description?: string
  interaction: { formOfWork: string; name: string }
  profile: {
    photo?: { url: string } | null
    personalInformation: { firstName: string; lastName: string }
  }
  portfolio: { name: string; images: { id: string; url: string }[] }[]
  rating: number
}
