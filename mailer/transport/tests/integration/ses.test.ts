import 'reflect-metadata'

import assert              from 'node:assert/strict'
import { once }            from 'node:events'
import { createServer }    from 'node:http'
import { it }              from 'node:test'

import { SESClient }       from '@aws-sdk/client-ses'

import { Transport }       from '../../src/Transport.js'
import { createSesSender } from '../../src/ses.sender.js'

it('sends multipart mail using the original SES SendRawEmail operation', async (t) => {
  const requests: Array<URLSearchParams> = []
  const server = createServer((request, response) => {
    let body = ''
    request.setEncoding('utf8')
    request.on('data', (chunk: string) => {
      body += chunk
    })
    request.on('end', () => {
      requests.push(new URLSearchParams(body))
      response
        .writeHead(200, { 'content-type': 'text/xml' })
        .end(
          '<SendRawEmailResponse><SendRawEmailResult><MessageId>fixture</MessageId></SendRawEmailResult></SendRawEmailResponse>'
        )
    })
  })
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  const address = server.address()
  assert.ok(address && typeof address !== 'string')
  const ses = new SESClient({
    region: 'us-east-1',
    credentials: { accessKeyId: 'fixture-key', secretAccessKey: 'fixture-only' },
    endpoint: `http://127.0.0.1:${address.port}`,
    maxAttempts: 1,
  })
  t.after(() => {
    ses.destroy()
    server.close()
  })

  const transport = new Transport('sender@example.test', createSesSender(ses))
  await transport.send(
    'recipient@example.test',
    'Reset password',
    '<p>reset-marker</p>',
    'reset-marker'
  )

  assert.equal(requests.length, 1)
  const [request] = requests
  assert.equal(request.get('Action'), 'SendRawEmail')
  assert.equal(request.get('Source'), 'sender@example.test')
  assert.equal(request.get('Destinations.member.1'), 'recipient@example.test')
  const raw = request.get('RawMessage.Data')
  assert.ok(raw)
  const mime = Buffer.from(raw, 'base64').toString()
  assert.match(mime, /Subject: Reset password\r\n/)
  assert.match(mime, /Content-Type: multipart\/alternative/i)
  assert.match(mime, /Content-Type: text\/plain[\s\S]*reset-marker/)
  assert.match(mime, /Content-Type: text\/html[\s\S]*<p>reset-marker<\/p>/)
})
