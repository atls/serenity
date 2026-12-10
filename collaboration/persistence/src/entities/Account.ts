import { EntitySchema }             from '@mikro-orm/core'

import { Account as AccountEntity } from '@collaboration/domain'
import { AccountType }              from '@collaboration/domain'
import { getStateKey }              from '@collaboration/domain'

export class Account extends AccountEntity {
  get replyLimited() {
    return this.type !== AccountType.pro && (this.stat[getStateKey()] || 0) >= 25
  }
}

export const accountSchema = new EntitySchema<Account>({
  class: Account,
  embeddable: true,
  properties: {
    type: {
      enum: true,
      items: () => AccountType,
      nativeEnumName: 'specialist_accounttype_enum',
      default: AccountType.free,
      fieldName: 'accountType',
    },
    stat: {
      type: 'json',
      columnType: 'jsonb',
      defaultRaw: "'{}'::jsonb",
      fieldName: 'accountStat',
    },
    replyLimited: { type: 'boolean', persist: false, getter: true },
  },
})
