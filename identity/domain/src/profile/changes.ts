export interface Current {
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

export type Failure = {
  errors: Partial<Record<keyof Edit | 'id' | 'type', string>>
  changes?: never
  unchanged?: never
}
export type Accepted = { changes: Changes; errors?: never; unchanged?: never }
