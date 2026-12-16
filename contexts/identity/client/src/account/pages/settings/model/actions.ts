export interface ProfileActions {
  save: (details: {
    firstName: string
    lastName: string
    address: string
    phone: string
  }) => Promise<boolean>
}
