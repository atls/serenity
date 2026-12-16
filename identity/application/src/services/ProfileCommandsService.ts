import { Injectable }     from '@nestjs/common'
import { Inject }         from '@nestjs/common'

import { KratosService }  from '@identity/kratos-adapter'
import { ImageOwnership } from '@protos/files/images'

import { mapIdentity }    from './UserQueriesService.js'

interface ProfileChange {
  id: string
  firstName?: string
  lastName?: string
  phone?: string
  photoId?: string
  address?: string
  website?: string
}

const record = (value: unknown): Record<string, unknown> =>
  value && typeof value === 'object' && !Array.isArray(value)
    ? Object.fromEntries(Object.entries(value))
    : {}

const name = (value: unknown) => (typeof value === 'string' ? value.trim() : '')

@Injectable()
export class ProfileCommandsService {
  constructor(
    private readonly kratos: KratosService,
    @Inject(ImageOwnership) private readonly images: Pick<ImageOwnership, 'owns'>
  ) {}

  async createProfile(
    request: Pick<ProfileChange, 'firstName' | 'id' | 'lastName'> & { type?: string }
  ) {
    if (!request.id) return { errors: { id: 'Session required' } }
    const identity = await this.kratos.getProfile(request.id)
    const user = mapIdentity(identity)
    if (!user.profile.type || (request.type && request.type !== user.profile.type))
      return { errors: { type: 'Account role does not match' } }
    const profile = record(record(identity.metadata_public).profile)
    const personal = record(profile.personalInformation)
    if (name(personal.firstName) && name(personal.lastName)) return { result: user }
    const firstName = name(request.firstName)
    const lastName = name(request.lastName)
    if (!firstName) return { errors: { firstName: 'First name required' } }
    if (!lastName) return { errors: { lastName: 'Last name required' } }
    const updated = await this.kratos.saveProfile(identity, {
      type: user.profile.type,
      personalInformation: { firstName, lastName },
    })
    return { result: mapIdentity(updated) }
  }

  async updateProfile(request: ProfileChange) {
    if (!request.id) return { errors: { id: 'Session required' } }
    const { firstName, lastName, phone, photoId, address, website } = request
    if ([firstName, lastName, phone, photoId, address, website].every((field) => field == null))
      return { errors: { id: 'No profile changes' } }
    if (photoId != null && (!photoId || !(await this.images.owns(request.id, [photoId]))))
      return { errors: { photoId: 'A verified upload is required' } }
    if (website && !URL.canParse(website)) return { errors: { website: 'Invalid website' } }
    if (website && !['http:', 'https:'].includes(new URL(website).protocol))
      return { errors: { website: 'Invalid website' } }
    const identity = await this.kratos.getProfile(request.id)
    const { type } = mapIdentity(identity).profile
    if (!type) return { errors: { id: 'Choose an account role first' } }
    const profile = record(record(identity.metadata_public).profile)
    const personal = record(profile.personalInformation)
    const nextFirst = firstName == null ? name(personal.firstName) : name(firstName)
    const nextLast = lastName == null ? name(personal.lastName) : name(lastName)
    if (!nextFirst) return { errors: { firstName: 'First name required' } }
    if (!nextLast) return { errors: { lastName: 'Last name required' } }
    const names = {
      ...(firstName == null ? {} : { firstName: nextFirst }),
      ...(lastName == null ? {} : { lastName: nextLast }),
    }
    const saved = await this.kratos.saveProfile(identity, {
      ...(profile.type === type ? {} : { type }),
      ...(photoId == null ? {} : { photo: { id: photoId } }),
      ...(Object.keys(names).length ? { personalInformation: names } : {}),
      ...(phone == null
        ? {}
        : { contactInformation: { phone: phone ? { number: phone.trim() } : null } }),
      ...(address == null ? {} : { address: address ? { formatted: address.trim() } : null }),
      ...(website == null ? {} : { website: website.trim() }),
    })
    return { result: mapIdentity(saved).profile }
  }
}
