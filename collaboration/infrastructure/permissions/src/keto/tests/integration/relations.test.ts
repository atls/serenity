import type { Relation } from '@collaboration/application'

import assert            from 'node:assert/strict'
import { it }            from 'node:test'

import { KetoRelations } from '../../relations.js'

it('reconciles from the read side after a lost response and refuses incomplete snapshots', async (t) => {
  const previous = process.env
  process.env = {
    ...previous,
    KETO_READ_URL: 'http://read.invalid',
    KETO_WRITE_URL: 'http://write.invalid',
  }
  t.after(() => {
    process.env = previous
  })
  const client = new KetoRelations()
  const old: Relation = {
    namespace: 'Project',
    object: 'serenity:P1',
    relation: 'selected',
    subject_id: 'old',
  }
  const current: Relation = { ...old, subject_id: 'new' }
  const foreign = { ...old, object: 'other:P1' }
  let visible = old
  let writes = 0
  let duplicatePage = false
  let ignoreWrite = false
  t.mock.method(globalThis, 'fetch', async (url: URL, init: RequestInit) => {
    if (init.method === 'PATCH') {
      assert.equal(url.host, 'write.invalid')
      writes += 1
      if (ignoreWrite) return new Response(null, { status: 204 })
      assert.equal(
        init.body,
        JSON.stringify([
          { action: 'delete', relation_tuple: old },
          { action: 'insert', relation_tuple: current },
        ])
      )
      visible = current
      throw new Error('Lost response')
    }
    assert.equal(url.host, 'read.invalid')
    if (!url.searchParams.has('page_token')) {
      return Response.json({ relation_tuples: [foreign], next_page_token: 'next' })
    }
    assert.equal(url.searchParams.get('page_token'), 'next')
    return Response.json({
      relation_tuples: [visible],
      next_page_token: duplicatePage ? 'next' : '',
    })
  })
  await assert.rejects(client.synchronize([current]), /Lost response/)
  await client.synchronize([current])
  assert.equal(writes, 1)
  duplicatePage = true
  await assert.rejects(client.synchronize([]), { name: 'KetoReadError' })
  assert.equal(writes, 1)
  duplicatePage = false
  ignoreWrite = true
  await assert.rejects(client.synchronize([]), { name: 'UnconfirmedRelationsError' })
  assert.equal(writes, 2)
})
