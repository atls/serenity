import type { Current }            from '../profile/changes.js'
import type { Edit }               from '../profile/changes.js'
import type { Changes }            from '../profile/changes.js'
import type { Failure }            from '../profile/changes.js'
import type { Accepted }           from '../profile/changes.js'
import type { ContactInformation } from './ContactInformation.js'
import type { ProfileType }        from './ProfileType.js'

import { Address }                 from './Address.js'
import { PersonalInformation }     from './PersonalInformation.js'
import { Photo }                   from './Photo.js'

export class Profile {
  type: ProfileType

  photo: Photo

  personalInformation: PersonalInformation

  contactInformation: ContactInformation

  address: Address

  website: string

  constructor(type: ProfileType, personalInformation: PersonalInformation) {
    this.type = type
    this.personalInformation = personalInformation
  }

  static update(current: Current, input: Edit): Accepted | Failure {
    if (!current.type) return { errors: { id: 'Choose an account role first' } }
    const { firstName, lastName, phone, address, website, photoId } = input
    if ([firstName, lastName, phone, address, website, photoId].every((value) => value == null))
      return { errors: { id: 'No profile changes' } }
    const name = new PersonalInformation(
      firstName ?? current.personalInformation.firstName,
      lastName ?? current.personalInformation.lastName
    )
    if (!name.firstName) return { errors: { firstName: 'First name required' } }
    if (!name.lastName) return { errors: { lastName: 'Last name required' } }
    const changes: Changes = {}
    if (firstName != null || lastName != null)
      changes.personalInformation = {
        ...(firstName != null ? { firstName: name.firstName } : {}),
        ...(lastName != null ? { lastName: name.lastName } : {}),
      }
    if (phone != null)
      changes.contactInformation = { phone: phone.trim() ? { number: phone.trim() } : null }
    if (address != null) changes.address = address.trim() ? new Address(address.trim()) : null
    if (website != null) {
      const url = website.trim()
      if (url && (!URL.canParse(url) || !['https:', 'http:'].includes(new URL(url).protocol)))
        return { errors: { website: 'Invalid website' } }
      changes.website = url
    }
    if (photoId != null) changes.photo = new Photo(photoId)
    return { changes }
  }

  static create(
    current: Current,
    input: Pick<Edit, 'firstName' | 'lastName'> & { type?: string }
  ): Accepted | Failure | { unchanged: true; changes?: never; errors?: never } {
    if (!current.type || (input.type && input.type !== current.type))
      return { errors: { type: 'Account role does not match' } }
    const { firstName, lastName } = current.personalInformation
    if (firstName.trim() && lastName.trim()) return { unchanged: true }
    const result = Profile.update(current, {
      firstName: input.firstName ?? '',
      lastName: input.lastName ?? '',
    })
    if (result.errors) return result
    return { changes: { type: current.type, ...result.changes } }
  }

  changePhoto(photo: Photo) {
    this.photo = photo
  }

  changePersonalInformation(personalInformation: PersonalInformation) {
    this.personalInformation = personalInformation
  }

  changeContactInformation(contactInformation: ContactInformation) {
    this.contactInformation = contactInformation
  }

  changeAddress(address: Address) {
    this.address = address
  }

  changeWebsite(website: string) {
    this.website = website
  }
}
