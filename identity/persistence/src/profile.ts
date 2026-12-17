import type { Profile } from '@identity/application'

import { EntitySchema } from '@mikro-orm/core'

export const profiles = new EntitySchema<Profile>({
  name: 'Profile',
  tableName: 'profiles',
  properties: {
    identityId: { type: 'string', primary: true, fieldName: 'identity_id' },
    type: { type: 'string' },
    firstName: { type: 'string', fieldName: 'first_name' },
    lastName: { type: 'string', fieldName: 'last_name' },
    photoId: { type: 'string', fieldName: 'photo_id', nullable: true },
    phone: { type: 'string', nullable: true },
    address: { type: 'string', nullable: true },
    website: { type: 'string', nullable: true },
  },
})
