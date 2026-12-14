import assert              from 'node:assert/strict'
import { once }            from 'node:events'
import { createServer }    from 'node:net'
import { it }              from 'node:test'

import { createTransport } from 'nodemailer'

import { getSmtpOptions }  from '../../src/smtp.options.js'

const production = {
  NODE_ENV: 'production',
  MAILER_SMTP_USER: 'test-user',
  MAILER_SMTP_PASSWORD: 'test-only',
  SENDER: 'sender@example.test',
}

it('uses the Postbox STARTTLS endpoint and requires runtime credentials and sender', () => {
  assert.throws(() => getSmtpOptions({ NODE_ENV: 'production' }), /SMTP authentication/)
  assert.throws(() => getSmtpOptions({ ...production, SENDER: undefined }), /SENDER/)

  const { sender, options } = getSmtpOptions(production)
  assert.equal(sender, production.SENDER)
  assert.equal(options.host, 'postbox.cloud.yandex.net')
  assert.equal(options.port, 587)
  assert.equal(options.secure, false)
  assert.equal(options.requireTLS, true)
  assert.equal(getSmtpOptions({}).options.auth, undefined)
})

it('refuses to authenticate or submit mail when STARTTLS is rejected', async (t) => {
  const commands: Array<string> = []
  const server = createServer((socket) => {
    socket.setEncoding('utf8')
    socket.write('220 fixture ESMTP\r\n')
    socket.on('data', (data: string) => {
      for (const line of data.trim().split('\r\n')) {
        const [command] = line.split(' ')
        commands.push(command)
        if (command === 'EHLO') socket.write('250-fixture\r\n250 AUTH PLAIN\r\n')
        else socket.end('454 TLS unavailable\r\n')
      }
    })
  })
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  t.after(() => {
    server.close()
  })
  const address = server.address()
  assert.ok(address && typeof address !== 'string')
  const { options } = getSmtpOptions({
    ...production,
    MAILER_SMTP_HOST: '127.0.0.1',
    MAILER_SMTP_PORT: String(address.port),
  })
  const smtp = createTransport(options)
  await assert.rejects(
    smtp.sendMail({ from: production.SENDER, to: 'recipient@example.test', text: 'fixture' }),
    { code: 'ETLS' }
  )
  assert.deepEqual(commands, ['EHLO', 'STARTTLS'])
})
