import 'reflect-metadata'

import type { AddressInfo } from 'node:net'
import type { TestContext } from 'node:test'
import type { identity }    from '@protos/interfaces'
import type { hits }        from '@protos/interfaces'

import assert               from 'node:assert/strict'
import { once }             from 'node:events'
import { createServer }     from 'node:http'
import { dirname }          from 'node:path'
import { it }               from 'node:test'

import { NestFactory }      from '@nestjs/core'
import { load }             from '@grpc/proto-loader'
import grpc                 from '@grpc/grpc-js'

import { PROTO_PATH }       from '@protos/common'
import { resolveProtoPath } from '@protos/common'

const startGateway = async (t: TestContext) => {
  const reads: Array<string> = []
  const writes: Array<string> = []
  const activities: Array<string> = []
  const kratos = createServer((req, res) => {
    const { cookie } = req.headers
    if (req.url !== '/sessions/whoami' || cookie === 'session=expired') {
      res.writeHead(401).end()
      return
    }

    const id = cookie === 'session=other' ? 'bob' : 'alice'
    res.end(
      JSON.stringify({
        active: cookie === 'session=valid' || cookie === 'session=other',
        identity: { id },
      })
    )
  })
  kratos.listen(0, '127.0.0.1')
  t.after(() => kratos.close())
  await once(kratos, 'listening')

  const server = new grpc.Server()
  t.after(() => {
    server.forceShutdown()
  })
  const add = async (
    name: string,
    service: string,
    handlers: grpc.UntypedServiceImplementation
  ) => {
    const path = resolveProtoPath(`@protos/${name}`, `${name}.proto`, import.meta.resolve)
    const definitions = await load(path, { includeDirs: [dirname(PROTO_PATH)] })
    const pkg = grpc.loadPackageDefinition(definitions)[name]
    const client = typeof pkg === 'object' && !('format' in pkg) ? pkg[service] : undefined
    if (typeof client !== 'function') throw new TypeError(service)
    server.addService(client.service, handlers)
  }
  const unary = <Input>(reply: (input: Input) => object): grpc.handleUnaryCall<Input, object> =>
    (call, done) => {
      done(null, reply(call.request))
    }
  await add('catalog', 'CatalogService', {
    getCategories: unary(() => ({ rows: [{ id: 'design', name: 'Design' }] })),
  })
  await add('hits', 'HitsService', {
    trackActivity: unary<hits.TrackActivityRequest>(({ id }) => {
      if (id) activities.push(id)
      return {}
    }),
  })
  await add('identity', 'IdentityService', {
    getUsers: unary<identity.GetUsersRequest>(({ filters }) => {
      const ids = filters?.id ?? []
      reads.push(...ids)
      return {
        rows: ids.map((id) => ({
          id,
          email: { address: 'test@example.invalid' },
          profile: { type: 'customer', address: { formatted: 'private' } },
        })),
      }
    }),
    updateProfile: unary<identity.UpdateProfileRequest>(({ id }) => {
      if (id) writes.push(id)
      return {}
    }),
  })
  await add('collaboration', 'CollaborationService', {
    getProjects: unary(() => ({ rows: [{ id: 'project', customerId: 'alice' }] })),
    getReplies: unary(() => ({ rows: [{ id: 'reply', projectId: 'project' }] })),
    getChatDiscussions: unary(() => ({
      rows: [{ id: 'chat', customerId: 'alice', specialistId: 'bob' }],
    })),
  })
  const port = await new Promise<number>((resolve, reject) => {
    server.bindAsync('127.0.0.1:0', grpc.ServerCredentials.createInsecure(), (error, bound) => {
      if (error) reject(error)
      else resolve(bound)
    })
  })
  server.start()
  const url = `127.0.0.1:${port}`
  const previous = process.env
  t.after(() => {
    process.env = previous
  })
  process.env = {
    ...previous,
    GRAPHQL_PATH: '/',
    IDENTITY_SERVICE_URL: url,
    HITS_SERVICE_URL: url,
    CATALOG_SERVICE_URL: url,
    COLLABORATION_SERVICE_URL: url,
    KRATOS_PUBLIC_URL: `http://127.0.0.1:${(kratos.address() as AddressInfo).port}`,
  }
  const { ApplicationModule } = await import('../../src/module.js')
  const app = await NestFactory.create(ApplicationModule, { abortOnError: false, logger: false })
  t.after(async () => app.close())
  await app.listen(0, '127.0.0.1')
  const endpoint = await app.getUrl()
  const request = async (query: string, cookie?: string) => {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-user': 'mallory',
        ...(cookie ? { cookie } : {}),
      },
      body: JSON.stringify({ query }),
    })
    return response.json() as Promise<{
      data: unknown
      errors?: Array<{ extensions: { code: string } }>
    }>
  }
  return { request, reads, writes, activities }
}

it('uses only a verified session for personal GraphQL operations', async (t) => {
  const { request, reads, writes, activities } = await startGateway(t)
  const update =
    'mutation { edit: updateProfile(input: {firstName: "A", lastName: "B"}) { __typename } }'
  const projects = '{ projects { rows { id replies { id } } } }'
  await t.test('guests can read the catalog without impersonating a user', async () => {
    await Promise.all(
      [undefined, 'session=expired', 'session=inactive'].map(async (cookie) => {
        assert.deepEqual(await request('{ me { id } categories { rows { id } } }', cookie), {
          data: { me: null, categories: { rows: [{ id: 'design' }] } },
        })
      })
    )
    assert.deepEqual(reads, [])
    assert.deepEqual(activities, [])
  })
  await t.test('personal writes require authentication before reaching the service', async () => {
    const response = await request(update, 'session=expired')
    assert.equal(response.errors?.[0]?.extensions.code, 'UNAUTHENTICATED')
    assert.deepEqual(writes, [])
  })
  await t.test('project replies are not public', async () => {
    assert.deepEqual(await request(projects), {
      data: { projects: { rows: [{ id: 'project', replies: [] }] } },
    })
  })
  await t.test(
    'session identity wins over the request header for reads, writes and activity',
    async () => {
      assert.deepEqual(await request('{ me { id profile { type } } }', 'session=valid'), {
        data: { me: { id: 'alice', profile: { type: 'customer' } } },
      })
      assert.deepEqual(await request(update, 'session=valid'), {
        data: { edit: { __typename: 'UpdateProfileResponse' } },
      })
      assert.deepEqual(await request(projects, 'session=valid'), {
        data: { projects: { rows: [{ id: 'project', replies: [{ id: 'reply' }] }] } },
      })
      assert.deepEqual(reads, ['alice'])
      assert.deepEqual(writes, ['alice'])
      assert.deepEqual(activities, ['alice'])
    }
  )
  await t.test('chat participants can see the recipient but not read their account', async () => {
    const session = 'session=valid'
    assert.deepEqual(
      await request(
        '{ me { email { address } discussions { recipient { id profile { address { formatted } } } } } }',
        session
      ),
      {
        data: {
          me: {
            email: { address: 'test@example.invalid' },
            discussions: [{ recipient: { id: 'bob', profile: { address: null } } }],
          },
        },
      }
    )
    const fields = ['email { address }', 'discussions { id }', 'replies { id }', 'projects { id }']
    await Promise.all(
      fields.map(async (field) => {
        const response = await request(`{ me { discussions { recipient { ${field} } } } }`, session)
        assert.deepEqual(response.data, { me: null })
        assert.equal(response.errors?.[0]?.extensions.code, 'FORBIDDEN')
      })
    )
  })
  await t.test(
    'a different signed-in account does not inherit replies from the previous owner',
    async () => {
      assert.deepEqual(await request(projects, 'session=other'), {
        data: { projects: { rows: [{ id: 'project', replies: [] }] } },
      })
      assert.deepEqual(await request('{ me { id } }', 'session=other'), {
        data: { me: { id: 'bob' } },
      })
    }
  )
})
