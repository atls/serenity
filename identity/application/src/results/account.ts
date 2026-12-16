export interface Account {
  id: string
  email: { address: string; verified: boolean }
  profile: {
    type: '' | 'customer' | 'specialist'
    personalInformation: { firstName: string; lastName: string }
    photo?: { id: string }
    contactInformation?: { phone?: { number: string } }
    address?: { formatted: string }
    website?: string
  }
}
