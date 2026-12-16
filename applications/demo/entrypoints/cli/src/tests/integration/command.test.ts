import assert            from 'node:assert/strict'
import { spawn }         from 'node:child_process'
import { once }          from 'node:events'
import { createServer }  from 'node:http'
import { it }            from 'node:test'
import { fileURLToPath } from 'node:url'

import { categories }    from '@catalog/cli'

it('separates help and usage errors from actual catalog requests and keeps diagnostics off stdout', async (t) => {
  let requests = 0
  const server = createServer((_, response) => {
    requests += 1
    if (requests === 1) {
      response.writeHead(503).end('private upstream details')
      return
    }
    const rows = categories.map(({ name, group }, i) => ({
      id: String(i),
      name: group,
      children: [{ id: String(i), name }],
    }))
    response.setHeader('content-type', 'application/json')
    response.end(JSON.stringify({ data: { categoryGroups: { rows } } }))
  })
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  t.after(() => server.close())
  const address = server.address()
  assert.ok(address && typeof address !== 'string')
  const run = async (...args: Array<string>) => {
    const child = spawn(
      process.execPath,
      [
        fileURLToPath(new URL('../../../../../../../.yarn/releases/yarn.js', import.meta.url)),
        'demo:catalog',
        ...args,
      ],
      {
        cwd: fileURLToPath(new URL('../../../../../../../', import.meta.url)),
        env: {
          ...process.env,
          NODE_NO_WARNINGS: '1',
          SERENITY_ENVIRONMENT: 'demo',
          PRIVATE_GATEWAY_URL: `http://127.0.0.1:${address.port}/`,
        },
      }
    )
    let output = ''
    let errors = ''
    child.stdout.on('data', (data) => {
      output += String(data)
    })
    child.stderr.on('data', (data) => {
      errors += String(data)
    })
    const [code] = await once(child, 'close')
    return { code, output, errors }
  }
  const help = await run('--help')
  assert.equal(help.code, 0)
  assert.match(help.output, /demo:catalog/)
  assert.equal(help.errors, '')
  const invalid = await run('--unknown')
  assert.equal(invalid.code, 2)
  assert.equal(invalid.output, '')
  assert.match(invalid.errors, /demo:catalog/)
  assert.equal(requests, 0)
  const failed = await run()
  assert.equal(failed.code, 1)
  assert.equal(failed.output, '')
  assert.match(failed.errors, /503/)
  assert.doesNotMatch(failed.errors, /private upstream details/)
  assert.equal(requests, 1)
  const success = await run()
  assert.equal(success.code, 0)
  assert.equal(success.errors, '')
  assert.deepEqual(JSON.parse(success.output), { groupsCreated: 0, categoriesCreated: 0 })
  assert.equal(requests, 3)
})
