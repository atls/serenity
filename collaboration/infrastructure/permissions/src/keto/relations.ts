import type { Relation }             from '@collaboration/application'
import type { Relations }            from '@collaboration/application'

import { Injectable }                from '@nestjs/common'

import { prefix }                    from '@collaboration/application/permissions'

import { KetoReadError }             from './errors/read.js'
import { UnconfirmedRelationsError } from './errors/unconfirmed-relations.js'
import { KetoWriteError }            from './errors/write.js'

const namespaces = new Set(['Marketplace', 'Project', 'Reply', 'Discussion'])

const key = ({ namespace, object, relation, subject_id, subject_set }: Relation) =>
  JSON.stringify([
    namespace,
    object,
    relation,
    subject_id,
    subject_set?.namespace,
    subject_set?.object,
    subject_set?.relation,
  ])

const index = (relations: Array<Relation>) => new Map(relations.map((tuple) => [key(tuple), tuple]))

interface Page {
  relation_tuples: Array<Relation>
  next_page_token: string
}

@Injectable()
export class KetoRelations implements Relations {
  private readonly readUrl = process.env.KETO_READ_URL

  private readonly writeUrl = process.env.KETO_WRITE_URL

  get configured() {
    return Boolean(this.readUrl && this.writeUrl)
  }

  async allows(namespace: Relation['namespace'], object: string, relation: string, user: string) {
    if (!this.configured || !user) return undefined
    try {
      const url = new URL('/relation-tuples/check', this.readUrl)
      url.search = new URLSearchParams({ namespace, object, relation, subject_id: user }).toString()
      const response = await fetch(url, { signal: AbortSignal.timeout(3000), redirect: 'error' })
      if (response.status !== 200 && response.status !== 403) return undefined
      const result: unknown = await response.json()
      if (!result || typeof result !== 'object' || !('allowed' in result)) return undefined
      if (response.status === 200 && result.allowed === true) return true
      if (response.status === 403 && result.allowed === false) return false
      return undefined
    } catch {
      return undefined
    }
  }

  async include(relations: Array<Relation>) {
    await this.scoped(relations, false)
  }

  async replace(relations: Array<Relation>) {
    await this.scoped(relations, true)
  }

  async synchronize(relations: Array<Relation>) {
    await this.reconcile(relations, async () => this.list(), true)
  }

  private async scoped(relations: Array<Relation>, replace: boolean) {
    if (!this.configured) throw new KetoWriteError()
    const scopes = new Map(
      relations.map((row) => [
        JSON.stringify([
          row.namespace,
          row.object,
          row.namespace === 'Marketplace' ? row.subject_id : null,
        ]),
        row,
      ])
    )
    const scoped = async () => {
      const pages = await Promise.all(Array.from(scopes.values(), async (row) => this.list(row)))
      return new Map(pages.flatMap((page) => Array.from(page)))
    }
    await this.reconcile(relations, scoped, replace)
  }

  private async reconcile(
    relations: Array<Relation>,
    read: () => Promise<Map<string, Relation>>,
    replace: boolean
  ) {
    const expected = index(relations)
    const actual = await read()
    const operations = []
    for (const [id, tuple] of actual) {
      if (replace && !expected.has(id)) operations.push({ action: 'delete', relation_tuple: tuple })
    }
    for (const [id, tuple] of expected) {
      if (!actual.has(id)) operations.push({ action: 'insert', relation_tuple: tuple })
    }
    if (operations.length === 0) return

    await this.patch(operations)
    const confirmed = await read()
    if (
      (replace && confirmed.size !== expected.size) ||
      Array.from(expected.keys()).some((id) => !confirmed.has(id))
    ) {
      throw new UnconfirmedRelationsError()
    }
  }

  private async patch(operations: Array<{ action: string; relation_tuple: Relation }>) {
    const response = await fetch(new URL('/admin/relation-tuples', this.writeUrl), {
      method: 'PATCH',
      headers: { 'content-type': 'application/json' },
      redirect: 'error',
      signal: AbortSignal.timeout(5000),
      body: JSON.stringify(operations),
    })
    if (!response.ok) throw new KetoWriteError()
  }

  private async list(scope?: Relation) {
    const tuples = new Map<string, Relation>()
    const pages = new Set<string>()
    const load = async (token: string): Promise<void> => {
      if (pages.has(token)) throw new KetoReadError()
      pages.add(token)
      const url = new URL('/relation-tuples', this.readUrl)
      url.searchParams.set('page_size', '100')
      if (scope) {
        url.searchParams.set('namespace', scope.namespace)
        url.searchParams.set('object', scope.object)
        if (scope.namespace === 'Marketplace') {
          if (!scope.subject_id) throw new KetoReadError()
          url.searchParams.set('subject_id', scope.subject_id)
        }
      }
      if (token) url.searchParams.set('page_token', token)
      const response = await fetch(url, { signal: AbortSignal.timeout(5000), redirect: 'error' })
      if (!response.ok) throw new KetoReadError()
      const page: Page = await response.json()
      if (!Array.isArray(page.relation_tuples) || typeof page.next_page_token !== 'string') {
        throw new KetoReadError()
      }
      for (const tuple of page.relation_tuples) {
        if (
          scope &&
          (tuple.namespace !== scope.namespace ||
            tuple.object !== scope.object ||
            (scope.namespace === 'Marketplace' && tuple.subject_id !== scope.subject_id))
        )
          throw new KetoReadError()
        if (namespaces.has(tuple.namespace) && tuple.object.startsWith(prefix))
          tuples.set(key(tuple), tuple)
      }
      if (page.next_page_token) await load(page.next_page_token)
    }
    await load('')
    return tuples
  }
}
