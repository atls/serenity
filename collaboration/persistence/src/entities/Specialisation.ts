import { EntitySchema }   from '@mikro-orm/core'

import { StringListType } from './string-list.type.js'

export class Specialisation {
  main: Array<string> | null = []

  additional: Array<string> | null = []
}

export const specialisationSchema = new EntitySchema<Specialisation>({
  class: Specialisation,
  embeddable: true,
  properties: {
    main: { type: StringListType, nullable: true, fieldName: 'specialisationMain' },
    additional: { type: StringListType, nullable: true, fieldName: 'specialisationAdditional' },
  },
})
