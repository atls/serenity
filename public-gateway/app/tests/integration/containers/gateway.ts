import 'reflect-metadata'

import type { AddressInfo } from 'node:net'
import type { TestContext } from 'node:test'
import type { identity }    from '@protos/interfaces'
import type { hits }        from '@protos/interfaces'

import { once }             from 'node:events'
import { createServer }     from 'node:http'
import { dirname }          from 'node:path'

import { NestFactory }      from '@nestjs/core'
import { load }             from '@grpc/proto-loader'
import grpc                 from '@grpc/grpc-js'

import { PROTO_PATH }       from '@protos/common'
import { resolveProtoPath } from '@protos/common'

export const startGateway = async (t: TestContext) => {
  const reads: Array<string> = []
  const writes: Array<string> = []
  const activities: Array<string> = []
  const kratos = createServer((req, res) => {
    const { cookie } = req.headers
    if (req.url !== '/sessions/whoami' || cookie === 'session=expired') {
      res.writeHead(401).end()
      return
    }

    if (cookie === 'session=offline') {
      res.writeHead(503).end()
      return
    }
    const id =
      new Map([
        ['session=other', 'bob'],
        ['session=new', 'new'],
      ]).get(cookie ?? '') ?? 'alice'
    res.end(
      JSON.stringify({
        active:
          cookie === 'session=valid' || cookie === 'session=other' || cookie === 'session=new',
        identity: {
          id,
          traits: { email: 'test@example.invalid' },
          verifiable_addresses: [{ value: 'test@example.invalid', verified: true }],
        },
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
    getOwnProfile: unary<identity.GetOwnProfileRequest>(({ identityId }) => {
      if (identityId) reads.push(identityId)
      return {
        id: identityId,
        ...(identityId === 'new'
          ? {}
          : { profile: { type: 'customer', address: { formatted: 'private' } } }),
      }
    }),
    getUsers: unary<identity.GetUsersRequest>(({ filters }) => {
      const ids = filters?.id ?? []
      reads.push(...ids)
      return {
        rows: ids
          .filter((id) => id !== 'missing')
          .map((id) => ({
            id,
            profile: {
              type: 'customer',
              address: { formatted: 'private' },
              contactInformation: { phone: { number: 'private' } },
              website: 'https://example.test',
            },
          })),
      }
    }),
    updateProfile: unary<identity.UpdateProfileRequest>(({ id }) => {
      if (id) writes.push(id)
      return {}
    }),
  })
  await add('collaboration', 'CollaborationService', {
    getSpecialists: unary<{ filters?: { id?: Array<string> } }>(({ filters }) => ({
      rows: (filters?.id ?? ['bob']).map((id) => ({ id })),
    })),
    getReviews: unary(() => ({
      rows: [{ id: 'review', specialistId: 'bob', customerId: 'missing', comment: 'Great' }],
    })),
    getProjects: unary<{ filters?: { id?: Array<string> } }>(({ filters }) => ({
      rows: [
        { id: 'project', customerId: 'alice' },
        ...(filters?.id?.includes('orphan') ? [{ id: 'orphan', customerId: 'missing' }] : []),
      ],
    })),
    getReplies: unary(() => ({
      rows: [
        {
          id: 'reply',
          projectId: 'project',
          discussion: {
            id: 'conversation',
            messages: [{ id: 'one', authorId: 'missing', content: 'Offer' }],
          },
        },
      ],
    })),
    getChatDiscussions: unary(() => ({
      rows: [
        {
          id: 'chat',
          customerId: 'alice',
          specialistId: 'bob',
          messages: [
            { id: 'first', authorId: 'alice' },
            { id: 'second', authorId: 'bob' },
          ],
        },
      ],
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
  const { ApplicationModule } = await import('../../../src/module.js')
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
  return { endpoint, request, reads, writes, activities }
}
