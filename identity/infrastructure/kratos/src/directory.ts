import type { Profiles }      from '@identity/application'
import type { Account }       from '@identity/application'
import type { Directory }     from '@identity/application'
import type { Identity }      from '@ory/kratos-client'

import { Configuration }      from '@ory/kratos-client'
import { IdentityApi }        from '@ory/kratos-client'

import { InvalidCursorError } from './errors/invalid-cursor.js'
import { account }            from './mapper.js'
import { patch }              from './patch.js'

const pageSize = 50

export class KratosDirectory implements Directory, Profiles {
  private readonly endpoint = process.env.KRATOS_ADMIN_URL || 'http://kratos:4434'

  private readonly client = new IdentityApi(new Configuration({ basePath: this.endpoint }))

  async load(id: string): ReturnType<Profiles['load']> {
    const { data } = await this.client.getIdentity({ id })
    const current = account(data)
    return {
      account: current,
      save: async (changes) => {
        const updated = await this.client.patchIdentity({
          id,
          jsonPatch: patch(data, changes, current.profile.type),
        })
        return account(updated.data)
      },
    }
  }

  async *users(ids?: ReadonlyArray<string>): AsyncGenerator<Account> {
    const records = ids?.length ? this.byId([...new Set(ids.filter(Boolean))]) : this.pages()
    for await (const batch of records) yield* batch.map(account)
  }

  private *byId(ids: Array<string>) {
    for (let start = 0; start < ids.length; start += pageSize)
      yield this.batch(ids.slice(start, start + pageSize))
  }

  private async batch(ids: Array<string>) {
    const { data } = await this.client.listIdentities({ ids })
    const found = new Map(data.map((row) => [row.id, row]))
    return ids.flatMap((id) => found.get(id) ?? [])
  }

  private pages(): AsyncIterable<Array<Identity>> {
    const seen = new Set<string>()
    let pageToken: string | undefined
    let done = false
    const next = async (): Promise<IteratorResult<Array<Identity>>> => {
      if (done) return { done: true, value: undefined }
      const { data, headers } = await this.client.listIdentities({ pageSize, pageToken })
      const link =
        typeof headers.link === 'string'
          ? /<([^>]+)>;\s*rel="next"/u.exec(headers.link)?.[1]
          : undefined
      if (link) {
        const token = new URL(link, this.endpoint).searchParams.get('page_token')
        if (!token || seen.has(token)) throw new InvalidCursorError()
        seen.add(token)
        pageToken = token
      } else done = true
      return { done: false, value: data }
    }
    return { [Symbol.asyncIterator]: () => ({ next }) }
  }
}
