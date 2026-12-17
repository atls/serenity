export interface Profile {
  identityId: string
  type: 'customer' | 'specialist'
  firstName: string
  lastName: string
  photoId?: string | null
  website?: string | null
  phone?: string | null
  address?: string | null
}

export function publicProfile(row: Profile) {
  return {
    type: row.type,
    personalInformation: { firstName: row.firstName, lastName: row.lastName },
    ...(row.photoId ? { photo: { id: row.photoId } } : {}),
    ...(row.website ? { website: row.website } : {}),
  }
}

export function ownProfile(row: Profile) {
  return {
    ...publicProfile(row),
    ...(row.phone ? { contactInformation: { phone: { number: row.phone } } } : {}),
    ...(row.address ? { address: { formatted: row.address } } : {}),
  }
}
