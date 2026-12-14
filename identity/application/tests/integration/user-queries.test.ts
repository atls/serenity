import assert                 from 'node:assert/strict'
import { once }               from 'node:events'
import { createServer }       from 'node:http'
import { it }                 from 'node:test'

import { KratosService }      from '@identity/kratos-adapter'

import { UserQueriesService } from '../../src/services/UserQueriesService.js'

it('reads identities through the Kratos adapter and paginates requests with omitted defaults', async (t) => {
  const identities = [
    {
      id: 'first',
      traits: { email: 'ada.specialist@example.test' },
      verifiable_addresses: [{ value: 'ada.specialist@example.test', verified: true }],
    },
    { id: 'second', traits: { email: 'customer@example.test' } },
  ]
  const api = createServer((request, response) => {
    if (request.method !== 'GET' || request.url?.split('?')[0] !== '/admin/identities') {
      response.writeHead(404).end()
      return
    }
    response.writeHead(200, { 'content-type': 'application/json' }).end(JSON.stringify(identities))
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
  assert.equal(first.pageInfo.hasNext, true)
  const second = await service.getUsers({ offset: 1 }, undefined, undefined)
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
})
