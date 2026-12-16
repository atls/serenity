interface Current {
  type: '' | 'customer' | 'specialist'
  personalInformation: { firstName: string; lastName: string }
}

export interface Edit {
  firstName?: string
  lastName?: string
  phone?: string
  address?: string
  website?: string
  photoId?: string
}

export interface Changes {
  type?: 'customer' | 'specialist'
  personalInformation?: { firstName?: string; lastName?: string }
  photo?: { id: string }
  contactInformation?: { phone: { number: string } | null }
  address?: { formatted: string } | null
  website?: string
}

type Failure = {
  errors: Partial<Record<keyof Edit | 'id' | 'type', string>>
  changes?: never
  unchanged?: never
}
type Accepted = { changes: Changes; errors?: never; unchanged?: never }

export function update(current: Current, input: Edit): Accepted | Failure {
  if (!current.type) return { errors: { id: 'Choose an account role first' } }
  const { firstName, lastName, phone, address, website, photoId } = input
  if ([firstName, lastName, phone, address, website, photoId].every((value) => value == null))
    return { errors: { id: 'No profile changes' } }
  if (!(firstName ?? current.personalInformation.firstName).trim())
    return { errors: { firstName: 'First name required' } }
  if (!(lastName ?? current.personalInformation.lastName).trim())
    return { errors: { lastName: 'Last name required' } }
  const changes: Changes = {}
  if (firstName != null || lastName != null)
    changes.personalInformation = {
      ...(firstName != null ? { firstName: firstName.trim() } : {}),
      ...(lastName != null ? { lastName: lastName.trim() } : {}),
    }
  if (phone != null)
    changes.contactInformation = { phone: phone.trim() ? { number: phone.trim() } : null }
  if (address != null) changes.address = address.trim() ? { formatted: address.trim() } : null
  if (website != null) {
    const url = website.trim()
    if (url && (!URL.canParse(url) || !['https:', 'http:'].includes(new URL(url).protocol)))
      return { errors: { website: 'Invalid website' } }
    changes.website = url
  }
  if (photoId != null) changes.photo = { id: photoId }
  return { changes }
}

export function create(
  current: Current,
  input: Pick<Edit, 'firstName' | 'lastName'> & { type?: string }
): Accepted | Failure | { unchanged: true; changes?: never; errors?: never } {
  if (!current.type || (input.type && input.type !== current.type))
    return { errors: { type: 'Account role does not match' } }
  const { firstName, lastName } = current.personalInformation
  if (firstName.trim() && lastName.trim()) return { unchanged: true }
  const result = update(current, {
    firstName: input.firstName ?? '',
    lastName: input.lastName ?? '',
  })
  if (result.errors) return result
  return { changes: { type: current.type, ...result.changes } }
}
