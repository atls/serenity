import 'reflect-metadata'

import assert           from 'node:assert/strict'
import { once }         from 'node:events'
import { createServer } from 'node:http'
import { it }           from 'node:test'

import { Client }       from 'typesense'
import { of }           from 'rxjs'
import { throwError }   from 'rxjs'

import { options }      from '../../config.js'
import { rebuild }      from '../../indexing/rebuild.js'

it('reconciles source pages and old document IDs only after both inputs are readable', async (t) => {
  let exportsRead = 0
  const server = createServer((req, res) => {
    if (req.url !== '/collections/projects/documents/export?include_fields=id') {
      res.writeHead(400).end()
      return
    }
    exportsRead += 1
    res.setHeader('content-type', 'text/plain')
    res.end('{"id":"P1"}\n{"id":"old"}\n')
  })
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  t.after(() => server.close())
  const address = server.address()
  assert.ok(address && typeof address !== 'string')
  const client = new Client(
    options({ TYPESENSE_URL: `http://127.0.0.1:${address.port}`, TYPESENSE_API_KEY: 'test' }).client
  )
  const seen: Array<string> = []
  const refresh = async (id: string) => {
    seen.push(id)
  }
  const page = (id: string, hasNext: boolean) => of({ rows: [{ id }], pageInfo: { hasNext } })
  await assert.rejects(
    rebuild(
      client,
      'projects',
      ({ offset }) => (offset ? throwError(() => new Error('source down')) : page('P1', true)),
      refresh
    ),
    /source down/u
  )
  await assert.rejects(
    rebuild(client, 'projects', () => page('P1', true), refresh),
    /incomplete/u
  )
  await assert.rejects(
    rebuild(client, 'projects', () => of({ rows: [], pageInfo: { hasNext: true } }), refresh),
    /incomplete/u
  )
  assert.equal(exportsRead, 0)
  assert.deepEqual(seen, [])
  await rebuild(
    client,
    'projects',
    ({ offset }) => (offset === 0 ? page('P1', true) : page('P2', false)),
    refresh
  )
  assert.deepEqual(seen, ['P1', 'P2', 'old'])
  await assert.rejects(
    rebuild(
      client,
      'projects',
      () => page('P1', false),
      async (id) => {
        if (id === 'old') throw new Error('write failed')
      }
    ),
    /write failed/u
  )
})
