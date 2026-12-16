import type { Customer } from '@collaboration/domain'

export interface Customers {
  getById: (id: string) => Promise<Customer>
}
