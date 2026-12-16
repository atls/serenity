import assert           from 'node:assert/strict'
import { once }         from 'node:events'
import { createServer } from 'node:http'
import { it }           from 'node:test'

import { categories }   from '../../categories.js'
import { populate }     from '../../populate.js'

it('resumes after a committed write without replacing unrelated data', async (t) => {
  const groups = [
    { id: 'other', name: 'Other', children: [{ id: 'original', name: 'Other service' }] },
  ]
  let writes = 0
  let fail = true
  const app = createServer((req, res) => {
    let body = ''
    req.setEncoding('utf8')
    req.on('data', (chunk: string) => {
      body += chunk
    })
    req.on('end', () => {
      const { query, variables } = JSON.parse(body) as {
        query: string
        variables: { input: { name: string; groupId: string } }
      }
      res.setHeader('content-type', 'application/json')
      if (query.includes('query DemoCatalog')) {
        res.end(JSON.stringify({ data: { categoryGroups: { rows: groups } } }))
        return
      }
      const { name, groupId } = variables.input
      const result = { id: String(writes), name }
      writes += 1
      if (query.includes('mutation DemoCreateGroup')) {
        groups.push({ ...result, children: [] })
        res.end(JSON.stringify({ data: { createCategoryGroup: { result } } }))
        return
      }
      const group = groups.find((entry) => entry.id === groupId)
      assert.ok(group)
      group.children.push(result)
      if (fail) {
        fail = false
        res.writeHead(503).end()
        return
      }
      res.end(JSON.stringify({ data: { createCategory: { result } } }))
    })
  })
  app.listen(0, '127.0.0.1')
  t.after(() => app.close())
  await once(app, 'listening')
  const address = app.address()
  assert.ok(address && typeof address !== 'string')
  const url = new URL(`http://127.0.0.1:${address.port}/`)
  await assert.rejects(populate(url))
  const result = await populate(url)
  assert.equal(result.categoriesCreated, categories.length - 1)
  assert.equal(result.groupsCreated, categories.length - 1)
  const snapshot = structuredClone(groups)
  assert.deepEqual(await populate(url), { categoriesCreated: 0, groupsCreated: 0 })
  assert.deepEqual(groups, snapshot)
  assert.equal(writes, 10)
  assert.deepEqual(groups[0], {
    id: 'other',
    name: 'Other',
    children: [{ id: 'original', name: 'Other service' }],
  })
  groups.push({ ...groups[1], id: 'duplicate' })
  await assert.rejects(populate(url))
  assert.equal(writes, 10)
})
