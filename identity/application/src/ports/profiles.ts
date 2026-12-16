import type { Changes } from '@identity/domain/profile'

import type { Account } from '../results/account.js'

export interface Profiles {
  load: (id: string) => Promise<{ account: Account; save: (changes: Changes) => Promise<Account> }>
}
