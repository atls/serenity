import type { Account } from '../results/account.js'

export interface Directory {
  users: (ids?: ReadonlyArray<string>) => AsyncIterable<Account>
}
