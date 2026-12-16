import type { Account }  from '@identity/application'
import type { Identity } from '@ory/kratos-client'

const field = (value: unknown, key: string): unknown =>
  value && typeof value === 'object' && Object.hasOwn(value, key)
    ? Reflect.get(value, key)
    : undefined
const string = (value: unknown) => (typeof value === 'string' ? value : '')
const role = (value: unknown) => (value === 'customer' || value === 'specialist' ? value : '')

export function account(identity: Identity): Account {
  const profile = field(identity.metadata_public, 'profile')
  const personal = field(profile, 'personalInformation')
  const address = string(field(identity.traits, 'email'))
  const photo = string(field(field(profile, 'photo'), 'id'))
  const phone = string(field(field(field(profile, 'contactInformation'), 'phone'), 'number'))
  const location = string(field(field(profile, 'address'), 'formatted'))
  const website = string(field(profile, 'website'))
  return {
    id: identity.id,
    email: {
      address,
      verified:
        identity.verifiable_addresses?.some(
          (item) => item.via === 'email' && item.value === address && item.verified
        ) ?? false,
    },
    profile: {
      type: role(field(profile, 'type')) || role(field(identity.traits, 'role')),
      personalInformation: {
        firstName: string(field(personal, 'firstName')),
        lastName: string(field(personal, 'lastName')),
      },
      ...(photo ? { photo: { id: photo } } : {}),
      ...(phone ? { contactInformation: { phone: { number: phone } } } : {}),
      ...(location ? { address: { formatted: location } } : {}),
      ...(website ? { website } : {}),
    },
  }
}
