import assert           from 'node:assert/strict'
import { once }         from 'node:events'
import { createServer } from 'node:http'
import { it }           from 'node:test'

import { Renderer }     from '../../src/Renderer.js'

it('renders a transactional email without changing the existing query format', async (t) => {
  const requests: Array<string> = []
  const html =
    '<html><head><title>Verify account</title></head><body><p>Confirm your email</p></body></html>'
  const server = createServer((request, response) => {
    requests.push(request.url ?? '')
    response.writeHead(200, { 'content-type': 'text/html' }).end(html)
  })
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  t.after(
    async () =>
      new Promise<void>((resolve, reject) => {
        server.close((error) => {
          if (error) {
            reject(error)
          } else {
            resolve()
          }
        })
      })
  )
  const address = server.address()
  assert.ok(address && typeof address !== 'string')
  const renderer = new Renderer(`http://127.0.0.1:${address.port}/`)
  const result = await renderer.render('email-verification', {
    email: { verificationToken: 'test token' },
    sendingId: 'fixture',
  })

  assert.deepEqual(requests, [
    '/_render/email-verification?email%5BverificationToken%5D=test%20token&sendingId=fixture',
  ])
  assert.equal(result.html, html)
  assert.equal(result.subject, 'Verify account')
  assert.match(result.text, /Confirm your email/)
})
