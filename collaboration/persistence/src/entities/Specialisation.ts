import { EntitySchema }   from '@mikro-orm/core'

import { StringListType } from './string-list.type.js'

export class Specialisation {
  main: string[] | null = []
  additional: string[] | null = []
}

export const specialisationSchema = new EntitySchema<Specialisation>({
  class: Specialisation,
  embeddable: true,
  properties: {
    main: { type: StringListType, nullable: true, fieldName: 'specialisationMain' },
    additional: { type: StringListType, nullable: true, fieldName: 'specialisationAdditional' },
  },
})
