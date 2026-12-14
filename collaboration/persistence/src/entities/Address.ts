import { EntitySchema } from '@mikro-orm/core'

export class Address {
  formatted!: string | null
}

export const addressSchema = new EntitySchema<Address>({
  class: Address,
  embeddable: true,
  properties: {
    formatted: {
      type: 'string',
      columnType: 'character varying',
      nullable: true,
      fieldName: 'addressFormatted',
    },
  },
})
