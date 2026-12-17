import assert                 from 'node:assert/strict'
import { once }               from 'node:events'
import { createServer }       from 'node:http'
import { it }                 from 'node:test'

import { endSession }         from '../../src/session.js'
import { resolveSessionUser } from '../../src/session.js'

it('separates guest, active and unavailable sessions and requires confirmed logout', async (t) => {
  const previous = process.env.KRATOS_PUBLIC_URL
  const calls: Array<string> = []
  const server = createServer((req, res) => {
    const path = new URL(req.url ?? '/', 'http://example.test')
    calls.push(path.pathname)
    const { cookie } = req.headers
    if (cookie === 'session=expired') {
      res.writeHead(401).end()
      return
    }
    if (cookie === 'session=unavailable') {
      res.writeHead(503).end()
      return
    }
    if (path.pathname === '/sessions/whoami') {
      res.end(
        JSON.stringify(
          cookie === 'session=broken' ? {} : { active: true, identity: { id: 'member' } }
        )
      )
      return
    }
    if (path.pathname === '/self-service/logout/browser') {
      res.end(JSON.stringify({ logout_token: 'test' }))
      return
    }
    if (path.pathname === '/self-service/logout' && path.searchParams.get('token') === 'test') {
      if (cookie === 'session=valid')
        res.setHeader('Set-Cookie', ['session=; Max-Age=0', 'other=; Max-Age=0'])
      res.writeHead(204).end()
      return
    }
    res.writeHead(404).end()
  })
  server.listen(0, '127.0.0.1')
  t.after(() => {
    server.close()
    if (previous === undefined) delete process.env.KRATOS_PUBLIC_URL
    else process.env.KRATOS_PUBLIC_URL = previous
  })
  await once(server, 'listening')
  const address = server.address()
  assert.ok(address && typeof address !== 'string')
  process.env.KRATOS_PUBLIC_URL = `http://127.0.0.1:${address.port}/`
  assert.equal(await resolveSessionUser(), null)
  assert.deepEqual(calls, [])
  assert.equal(await resolveSessionUser('session=expired'), null)
  assert.equal(await resolveSessionUser('session=valid'), 'member')
  await assert.rejects(resolveSessionUser('session=unavailable'), /verification unavailable/)
  await assert.rejects(resolveSessionUser('session=broken'), /verification unavailable/)
  assert.deepEqual(await endSession('session=expired'), [])
  await assert.rejects(endSession('session=unavailable'))
  await assert.rejects(endSession('session=unchanged'), /did not clear/)
  assert.deepEqual(await endSession('session=valid'), ['session=; Max-Age=0', 'other=; Max-Age=0'])
})
