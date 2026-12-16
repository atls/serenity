import assert              from 'node:assert/strict'
import { once }            from 'node:events'
import { createServer }    from 'node:http'
import { it }              from 'node:test'

import { CreateProfile }   from '@identity/application'
import { UpdateProfile }   from '@identity/application'

import { KratosDirectory } from '../../directory.js'

it('only patches selected fields of the session profile and keeps the original role', async (t) => {
  const id = 'alice'
  const original = {
    id,
    traits: { email: 'alice@example.invalid', role: 'customer' },
    metadata_public: {
      plan: 'pro',
      profile: {
        type: 'customer',
        personalInformation: { firstName: 'A', lastName: 'B' },
        photo: { id: 'original' },
        website: 'https://example.test',
      },
    },
  }
  const patches: Array<unknown> = []
  const api = createServer((req, res) => {
    if (req.url !== '/admin/identities/alice') {
      res.writeHead(404).end()
      return
    }
    res.setHeader('content-type', 'application/json')
    if (req.method === 'PATCH') {
      let data = ''
      req.setEncoding('utf8')
      req.on('data', (chunk: string) => {
        data += chunk
      })
      req.on('end', () => {
        patches.push(JSON.parse(data))
        original.metadata_public.profile.personalInformation.firstName = 'Updated'
        res.end(JSON.stringify(original))
      })
      return
    }
    res.end(JSON.stringify(original))
  })
  api.listen(0, '127.0.0.1')
  t.after(() => api.close())
  await once(api, 'listening')
  const address = api.address()
  assert.ok(address && typeof address !== 'string')
  const previous = process.env.KRATOS_ADMIN_URL
  process.env.KRATOS_ADMIN_URL = `http://127.0.0.1:${address.port}`
  t.after(() => {
    if (previous === undefined) delete process.env.KRATOS_ADMIN_URL
    else process.env.KRATOS_ADMIN_URL = previous
  })
  const directory = new KratosDirectory()
  const create = new CreateProfile(directory)
  const update = new UpdateProfile(directory, {
    owns: async (owner, ids) => owner === id && ids.length === 1 && ids[0] === 'confirmed',
  })
  assert.ok((await create.execute({ id, type: 'specialist' })).errors)
  assert.ok((await update.execute({ id: '', firstName: 'Test' })).errors)
  assert.ok((await update.execute({ id, photoId: 'foreign' })).errors)
  assert.ok((await update.execute({ id, firstName: '  ' })).errors)
  assert.ok((await update.execute({ id, website: 'ftp://example.invalid' })).errors)
  assert.equal(
    (await create.execute({ id, firstName: 'Again', lastName: 'Name' })).result?.profile
      .personalInformation.firstName,
    'A'
  )
  assert.equal(patches.length, 0)
  const response = await update.execute({ id, firstName: ' Updated ' })
  assert.deepEqual(patches, [
    [
      {
        op: 'add',
        path: '/metadata_public/profile/personalInformation/firstName',
        value: 'Updated',
      },
    ],
  ])
  assert.deepEqual(response.result?.personalInformation, { firstName: 'Updated', lastName: 'B' })
  assert.equal(response.result.type, 'customer')
  assert.equal(response.result.website, 'https://example.test')
  assert.equal(response.result.photo?.id, 'original')
  await update.execute({ id, photoId: 'confirmed' })
  assert.deepEqual(patches[1], [
    { op: 'add', path: '/metadata_public/profile/photo/id', value: 'confirmed' },
  ])
})
