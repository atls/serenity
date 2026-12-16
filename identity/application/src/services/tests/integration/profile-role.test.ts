import assert                 from 'node:assert/strict'
import { once }               from 'node:events'
import { createServer }       from 'node:http'
import { it }                 from 'node:test'

import { KratosService }      from '@identity/kratos-adapter'

import { UserQueriesService } from '../../UserQueriesService.js'

it('uses an explicit role regardless of email and plan, preserving existing profiles', async (t) => {
  const identities = [
    {
      id: 'legacy',
      traits: { email: 'specialist@example.test' },
      metadata_public: { account: 'pro' },
    },
    { id: 'unknown', traits: { role: 'pro' }, metadata_public: { profile: { type: 'admin' } } },
    { id: 'buyer', traits: { role: 'customer', email: 'specialist@example.test' } },
    { id: 'seller', traits: { role: 'specialist' }, metadata_public: { account: 'free' } },
    {
      id: 'existing',
      traits: { role: 'customer' },
      metadata_public: { profile: { type: 'specialist' } },
    },
    {
      id: 'original',
      traits: { role: 'specialist' },
      metadata_public: { profile: { type: 'customer' } },
    },
  ]
  const kratos = createServer((_, response) => {
    response.writeHead(200, { 'content-type': 'application/json' }).end(JSON.stringify(identities))
  })
  kratos.listen(0, '127.0.0.1')
  t.after(() => kratos.close())
  await once(kratos, 'listening')
  const address = kratos.address()
  assert.ok(address && typeof address !== 'string')
  const previous = process.env.KRATOS_ADMIN_URL
  process.env.KRATOS_ADMIN_URL = `http://127.0.0.1:${address.port}`
  t.after(() => {
    if (previous === undefined) delete process.env.KRATOS_ADMIN_URL
    else process.env.KRATOS_ADMIN_URL = previous
  })
  const service = new UserQueriesService(new KratosService())
  const { rows } = await service.getUsers()
  assert.deepEqual(
    rows.map(({ profile }) => profile.type),
    ['', '', 'customer', 'specialist', 'specialist', 'customer']
  )
})
