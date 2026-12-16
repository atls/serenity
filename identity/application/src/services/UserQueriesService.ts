import { Injectable }    from '@nestjs/common'

import { KratosService } from '@identity/kratos-adapter'

type IdentityRecord = Awaited<ReturnType<KratosService['getProfiles']>>[number]

const readField = (value: unknown, key: string): unknown =>
  value !== null && typeof value === 'object' && key in value ? Reflect.get(value, key) : undefined

const readString = (value: unknown): string => (typeof value === 'string' ? value : '')

const defaultPager = { offset: 0, take: 24 }

const toCapitalized = (value: string) =>
  value ? `${value.slice(0, 1).toUpperCase()}${value.slice(1).toLowerCase()}` : ''

const role = (value: unknown) => (value === 'customer' || value === 'specialist' ? value : '')

const profileRole = (profile: unknown, traits: unknown) => {
  const saved =
    profile && typeof profile === 'object' && 'type' in profile ? role(profile.type) : ''
  if (saved) return saved
  return traits && typeof traits === 'object' && 'role' in traits ? role(traits.role) : ''
}

const resolvePersonalInformation = (profile: unknown, email: string) => {
  const [localPart = 'user'] = email.split('@')
  const [firstNameByEmail = 'User', lastNameByEmail = ''] = localPart
    .split(/[._+-]+/)
    .filter(Boolean)
    .map(toCapitalized)
  const information = readField(profile, 'personalInformation')
  const firstName = readString(readField(information, 'firstName')) || firstNameByEmail
  const lastName = readString(readField(information, 'lastName')) || lastNameByEmail

  return { firstName, lastName }
}

const mapProfile = (identity: IdentityRecord) => {
  const profile = readField(readField(identity, 'metadata_public'), 'profile')
  const email = readString(readField(identity.traits, 'email'))
  const photoId = readString(readField(readField(profile, 'photo'), 'id'))
  const contactInformation = readField(profile, 'contactInformation')
  const address = readField(profile, 'address')
  const website = readString(readField(profile, 'website'))
  return {
    type: profileRole(profile, identity.traits),
    personalInformation: resolvePersonalInformation(profile, email),
    ...(photoId ? { photo: { id: photoId } } : {}),
    ...(contactInformation ? { contactInformation } : {}),
    ...(address ? { address } : {}),
    ...(website ? { website } : {}),
  }
}

const mapEmail = (identity: IdentityRecord) => {
  const address = readString(readField(identity.traits, 'email'))
  const verified =
    identity.verifiable_addresses?.some(
      (item) => item.value === address && Boolean(item.verified)
    ) || false

  return { address, verified }
}

export const mapIdentity = (identity: IdentityRecord) => ({
  id: identity.id,
  email: mapEmail(identity),
  profile: mapProfile(identity),
})

@Injectable()
export class UserQueriesService {
  constructor(private readonly kratosService: KratosService) {}

  async getUsers(
    pager?: { offset?: number; take?: number },
    _order?: { by?: string; direction?: string },
    filters?: { id?: Array<string> }
  ) {
    const { offset = defaultPager.offset, take = defaultPager.take } = pager || defaultPager

    const allIdentities = await this.kratosService.getProfiles()
    const ids = filters?.id
    const identities = ids?.length
      ? allIdentities.filter((identity) => ids.includes(identity.id))
      : allIdentities

    const total = identities.length
    const rows = identities.slice(offset, offset + take).map(mapIdentity)

    return {
      rows,
      pageInfo: {
        hasNext: total > take + offset,
      },
    }
  }
}
