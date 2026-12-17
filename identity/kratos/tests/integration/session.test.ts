import assert                 from 'node:assert/strict'
import { once }               from 'node:events'
import { createServer }       from 'node:http'
import { it }                 from 'node:test'

import { logoutDestination }  from '../../src/session.js'
import { resolveSessionUser } from '../../src/session.js'

it('separates guest, active and unavailable sessions and only redirects to a trusted Kratos logout flow', async (t) => {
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
          cookie === 'session=broken'
            ? {}
            : { active: true, identity: { id: cookie === 'session=blank' ? '  ' : 'member' } }
        )
      )
      return
    }
    if (path.pathname === '/self-service/logout/browser') {
      const origin =
        cookie === 'session=foreign'
          ? 'https://other.example.test'
          : 'https://accounts.example.test'
      res.end(
        JSON.stringify({
          logout_token: 'test',
          logout_url: `${origin}/self-service/logout?token=test`,
        })
      )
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
  assert.equal(calls.length, 0)
  assert.equal(await resolveSessionUser('session=expired'), null)
  assert.equal(await resolveSessionUser('session=valid'), 'member')
  await assert.rejects(resolveSessionUser('session=unavailable'), /verification unavailable/)
  await assert.rejects(resolveSessionUser('session=broken'), /verification unavailable/)
  await assert.rejects(resolveSessionUser('session=blank'), /verification unavailable/)
  const logout = async (cookie: string) =>
    logoutDestination(cookie, 'https://accounts.example.test', 'https://site.example.test')
  assert.equal(await logout('session=expired'), 'https://site.example.test/')
  await assert.rejects(logout('session=unavailable'))
  await assert.rejects(logout('session=foreign'), /Invalid logout flow/)
  assert.equal(
    await logout('session=valid'),
    'https://accounts.example.test/self-service/logout?token=test'
  )
  assert.ok(!calls.includes('/self-service/logout'))
})
