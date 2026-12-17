import type { Identity } from '@ory/kratos-client'

function field(value: unknown, key: string): unknown {
  return value && typeof value === 'object' && Object.hasOwn(value, key)
    ? Reflect.get(value, key)
    : undefined
}

function text(value: unknown, key: string) {
  const content = field(value, key)
  return typeof content === 'string' ? content.trim() : undefined
}

export function legacyProfile(identity: Identity) {
  const profile = field(identity.metadata_public, 'profile')
  const type = text(profile, 'type')
  if (type !== 'customer' && type !== 'specialist') return null
  const person = field(profile, 'personalInformation')
  const firstName = text(person, 'firstName')
  const lastName = text(person, 'lastName')
  if (!firstName && !lastName) return null
  return {
    identityId: identity.id,
    type,
    firstName: firstName ?? '',
    lastName: lastName ?? '',
    photoId: text(field(profile, 'photo'), 'id'),
    website: text(profile, 'website'),
    address: text(field(profile, 'address'), 'formatted'),
    phone: text(field(field(profile, 'contactInformation'), 'phone'), 'number'),
  } as const
}
