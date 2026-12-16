import type { Directory } from '../ports/directory.js'
import type { Account }   from '../results/account.js'

const defaultLimit = 24

export class ReadUsers {
  constructor(private readonly directory: Directory) {}

  async execute(pager?: { offset?: number; take?: number }, filters?: { id?: Array<string> }) {
    const ids = filters?.id
    const offset = pager?.offset ?? 0
    const take = pager?.take ?? (ids?.length || defaultLimit)
    const rows: Array<Account> = []
    let index = 0
    for await (const account of this.directory.users(ids)) {
      index += 1
      if (index <= offset) continue
      if (rows.length >= take) return { rows, pageInfo: { hasNext: true } }
      rows.push(account)
    }
    return { rows, pageInfo: { hasNext: false } }
  }
}
