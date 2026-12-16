import assert                 from 'node:assert/strict'
import { once }               from 'node:events'
import { createServer }       from 'node:http'
import { it }                 from 'node:test'

import { KratosService }      from '@identity/kratos-adapter'

import { UserQueriesService } from '../../UserQueriesService.js'

it('reads requested identities in order and follows Kratos cursors for unfiltered pages', async (t) => {
  const identities = [
    {
      id: 'first',
      traits: { email: 'ada.specialist@example.test' },
      verifiable_addresses: [{ value: 'ada.specialist@example.test', verified: true }],
    },
    {
      id: 'second',
      traits: { email: 'customer@example.test' },
      verifiable_addresses: [
        { value: 'previous@example.test', verified: true },
        { value: 'customer@example.test', verified: false },
      ],
    },
  ]
  const requests: Array<URL> = []
  const api = createServer((request, response) => {
    const url = new URL(request.url || '/', 'http://localhost')
    if (request.method !== 'GET' || url.pathname !== '/admin/identities') {
      response.writeHead(404).end()
      return
    }
    requests.push(url)
    const ids = url.searchParams.getAll('ids')
    if (ids.length) {
      response.end(JSON.stringify(identities.filter(({ id }) => ids.includes(id))))
      return
    }
    const offset = Number(url.searchParams.get('page_token') ?? 0)
    const end = offset + 17
    if (end < identities.length) {
      response.setHeader(
        'link',
        `</admin/identities?page_token=0>; rel="first", </admin/identities?page_token=${end}>; rel="next"`
      )
    }
    response
      .writeHead(200, { 'content-type': 'application/json' })
      .end(JSON.stringify(identities.slice(offset, end)))
  })
  api.listen(0, '127.0.0.1')
  await once(api, 'listening')
  t.after(
    async () =>
      new Promise<void>((resolve, reject) => {
        api.close((error) => {
          if (error) reject(error)
          else resolve()
        })
      })
  )
  const address = api.address()
  assert.ok(address && typeof address !== 'string')
  const previous = process.env.KRATOS_ADMIN_URL
  process.env.KRATOS_ADMIN_URL = `http://127.0.0.1:${address.port}`
  t.after(() => {
    if (previous === undefined) delete process.env.KRATOS_ADMIN_URL
    else process.env.KRATOS_ADMIN_URL = previous
  })
  const service = new UserQueriesService(new KratosService())
  const first = await service.getUsers({ take: 1 }, undefined, undefined)
  assert.deepEqual(
    first.rows.map((user) => user.id),
    ['first']
  )
  assert.deepEqual(first.rows[0].email, { address: 'ada.specialist@example.test', verified: true })
  assert.deepEqual(first.rows[0].profile.personalInformation, { firstName: '', lastName: '' })
  assert.equal(first.pageInfo.hasNext, true)
  const second = await service.getUsers({ offset: 1 }, undefined, undefined)
  assert.deepEqual(second.rows[0].email, { address: 'customer@example.test', verified: false })
  assert.deepEqual(
    second.rows.map((user) => user.id),
    ['second']
  )
  const filtered = await service.getUsers(undefined, undefined, { id: ['second'] })
  assert.deepEqual(
    filtered.rows.map((user) => user.id),
    ['second']
  )
  assert.equal(filtered.pageInfo.hasNext, false)
  identities.push(
    ...Array.from({ length: 58 }, (_, i) => ({
      id: `user-${i + 3}`,
      traits: { email: `user-${i + 3}@example.invalid` },
      verifiable_addresses: [],
    }))
  )
  const ids = identities.map(({ id }) => id)
  requests.length = 0
  const last = await service.getUsers(undefined, undefined, { id: ['user-60'] })
  assert.deepEqual(
    last.rows.map(({ id }) => id),
    ['user-60']
  )
  assert.deepEqual(requests[0].searchParams.getAll('ids'), ['user-60'])
  const batch = await service.getUsers(undefined, undefined, {
    id: ['unknown', ...ids.toReversed(), 'first'],
  })
  assert.deepEqual(
    batch.rows.map(({ id }) => id),
    ids.toReversed()
  )
  assert.equal(batch.pageInfo.hasNext, false)
  assert.deepEqual(
    requests.slice(1).map((url) => url.searchParams.getAll('ids').length),
    [50, 11]
  )
  const missing = await service.getUsers(undefined, undefined, { id: ['unknown'] })
  assert.deepEqual(missing.rows, [])
  const page = await service.getUsers({ offset: 1, take: 1 }, undefined, {
    id: ['first', 'unknown', 'second', 'user-60'],
  })
  assert.deepEqual(
    page.rows.map(({ id }) => id),
    ['second']
  )
  assert.equal(page.pageInfo.hasNext, true)
  requests.length = 0
  const firstPage = await service.getUsers()
  assert.equal(firstPage.pageInfo.hasNext, true)
  assert.equal(requests.length, 2)
  const secondPage = await service.getUsers({ offset: 24 })
  const thirdPage = await service.getUsers({ offset: 48 })
  assert.deepEqual(
    [...firstPage.rows, ...secondPage.rows, ...thirdPage.rows].map(({ id }) => id),
    ids
  )
  assert.equal(secondPage.pageInfo.hasNext, true)
  assert.equal(thirdPage.pageInfo.hasNext, false)
})
