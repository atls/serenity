import type { Relation } from '@collaboration/application'

import assert            from 'node:assert/strict'
import { it }            from 'node:test'

import { KetoRelations } from '../../relations.js'

it('distinguishes a denied permission from a failed or inconsistent permission check', async (t) => {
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
  const check = async () =>
    client.allows('Marketplace', 'serenity:platform', 'offerService', 'first')
  let status = 403
  let allowed = false
  t.mock.method(globalThis, 'fetch', async () => Response.json({ allowed }, { status }))
  assert.equal(await check(), false)
  status = 503
  assert.equal(await check(), undefined)
  status = 200
  assert.equal(await check(), undefined)
  allowed = true
  assert.equal(await check(), true)
  status = 403
  assert.equal(await check(), undefined)
})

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

it('confirms scoped participants without revoking other relations or duplicating writes', async (t) => {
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
  const first: Relation = {
    namespace: 'Discussion',
    object: 'serenity:room',
    relation: 'participants',
    subject_id: 'buyer',
  }
  const second: Relation = { ...first, subject_id: 'specialist' }
  const current = [first]
  let writes = 0
  t.mock.method(globalThis, 'fetch', async (url: URL, init: RequestInit) => {
    if (init.method === 'PATCH') {
      writes += 1
      assert.equal(init.body, JSON.stringify([{ action: 'insert', relation_tuple: second }]))
      current.push(second)
      return new Response(null, { status: 204 })
    }
    assert.equal(url.searchParams.get('namespace'), 'Discussion')
    assert.equal(url.searchParams.get('object'), first.object)
    return Response.json({ relation_tuples: current, next_page_token: '' })
  })
  await client.include([second])
  await client.include([first, second])
  assert.equal(writes, 1)
})
