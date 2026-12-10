import { EntitySchema } from '@mikro-orm/core'

import { FormOfWork }   from '@collaboration/domain'

export class Interaction {
  formOfWork = FormOfWork.person

  name?: string

  numberOfEmployees?: string
}

export const interactionSchema = new EntitySchema<Interaction>({
  class: Interaction,
  embeddable: true,
  properties: {
    formOfWork: {
      enum: true,
      items: () => FormOfWork,
      nativeEnumName: 'specialist_interactionformofwork_enum',
      default: FormOfWork.person,
      fieldName: 'interactionFormofwork',
    },
    name: {
      type: 'string',
      columnType: 'character varying',
      nullable: true,
      fieldName: 'interactionName',
    },
    numberOfEmployees: {
      type: 'string',
      columnType: 'character varying',
      nullable: true,
      fieldName: 'interactionNumberofemployees',
    },
  },
})
