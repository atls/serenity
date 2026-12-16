import 'reflect-metadata'

import type { AddressInfo }   from 'node:net'
import type { TestContext }   from 'node:test'
import type { collaboration } from '@protos/interfaces'
import type { identity }      from '@protos/interfaces'
import type { files }         from '@protos/interfaces'
import type { hits }          from '@protos/interfaces'

import { once }               from 'node:events'
import { createServer }       from 'node:http'
import { dirname }            from 'node:path'

import { NestFactory }        from '@nestjs/core'
import { load }               from '@grpc/proto-loader'
import grpc                   from '@grpc/grpc-js'

import { PROTO_PATH }         from '@protos/common'
import { resolveProtoPath }   from '@protos/common'

export const startGateway = async (t: TestContext) => {
  const reads: Array<string> = []
  const writes: Array<string> = []
  const activities: Array<string> = []
  const participants: Array<Array<Buffer | string>> = []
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
    getActivities: unary(() => ({ rows: [{ id: 'alice', last: 1700000001000 }] })),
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
          profile: {
            type: id === 'bob' ? 'specialist' : 'customer',
            personalInformation: { firstName: 'Alice', lastName: 'Viewer' },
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
  await add('files', 'FilesService', {
    getFiles: unary(() => ({ rows: [{ id: 'photo', url: 'https://example.test/work' }] })),
    createUpload: unary<files.CreateUploadRequest>(({ ownerId }) => ({
      result: { id: ownerId, url: 'https://test.invalid/upload', fields: [] },
    })),
    confirmUpload: (
      call: grpc.ServerUnaryCall<files.ConfirmUploadRequest, object>,
      done: grpc.sendUnaryData<object>
    ) => {
      if (call.request.id !== call.request.ownerId) {
        done({ code: grpc.status.PERMISSION_DENIED, message: 'Permission denied' })
        return
      }
      done(null, { result: { id: call.request.id, url: 'https://test.invalid/preview' } })
    },
  })
  const denyWrite: grpc.handleUnaryCall<object, object> = (_, done) => {
    done({ code: grpc.status.PERMISSION_DENIED, message: 'Permission denied' })
  }
  await add('portfolio', 'PortfolioService', {
    getPortfolio: unary(() => ({
      rows: [
        { id: 'one', name: 'Kitchen', images: ['photo'], userId: 'bob' },
        { id: 'other', name: 'Do not include', images: [], userId: 'other' },
      ],
    })),
    createPortfolio: denyWrite,
    updatePortfolio: denyWrite,
  })
  await add('search', 'SearchService', {
    searchProjects: unary(() => ({ rows: [{ id: 'project' }] })),
    searchSpecialists: unary(() => ({ rows: [{ id: 'bob' }] })),
  })
  await add('collaboration', 'CollaborationService', {
    getSpecialists: unary(() => ({
      rows: [{ id: 'bob', description: 'My work', specialisation: { main: ['design'] } }],
    })),
    createProject: (_: grpc.ServerUnaryCall<object, object>, done: grpc.sendUnaryData<object>) => {
      done({ code: grpc.status.INVALID_ARGUMENT, message: 'Invalid worksheet' })
    },
    publishProject: (
      call: grpc.ServerUnaryCall<collaboration.PublishProjectRequest, object>,
      done: grpc.sendUnaryData<object>
    ) => {
      const { customerId, projectId } = call.request
      if (customerId !== 'alice') {
        done({ code: grpc.status.PERMISSION_DENIED, message: 'Access denied' })
      } else if (projectId === 'invalid') {
        done({ code: grpc.status.INVALID_ARGUMENT, message: 'Invalid worksheet' })
      } else if (projectId === 'draft') {
        done(null, { errors: { projectId: 'Incomplete' } })
      } else {
        done(null, { result: { id: projectId, status: 'published' } })
      }
    },
    updateSpecialist: denyWrite,
    getProjects: (
      call: grpc.ServerUnaryCall<collaboration.GetProjectsRequest, object>,
      done: grpc.sendUnaryData<object>
    ) => {
      const customerIds = call.request.filters?.customerId
      if (!customerIds?.length) {
        done(null, {
          rows: [{ id: 'project', customerId: 'alice', publicationDate: 1700000000000 }],
        })
        return
      }
      const [owner] = customerIds
      if (customerIds.length !== 1 || call.metadata.get('serenity-participant')[0] !== owner) {
        done({ code: grpc.status.PERMISSION_DENIED, message: 'Access denied' })
        return
      }
      done(null, {
        rows:
          owner === 'alice'
            ? [{ id: 'own', customerId: owner, name: 'Private draft', status: 'draft', budget: 10 }]
            : [],
      })
    },
    getReplies: (call: grpc.ServerUnaryCall<object, object>, done: grpc.sendUnaryData<object>) => {
      participants.push(call.metadata.get('serenity-participant'))
      done(null, { rows: [{ id: 'reply', projectId: 'project' }] })
    },
    getChatDiscussions: (
      call: grpc.ServerUnaryCall<object, object>,
      done: grpc.sendUnaryData<object>
    ) => {
      participants.push(call.metadata.get('serenity-participant'))
      done(null, { rows: [{ id: 'chat', customerId: 'alice', specialistId: 'bob' }] })
    },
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
    FILES_SERVICE_URL: url,
    PORTFOLIO_SERVICE_URL: url,
    CATALOG_SERVICE_URL: url,
    SEARCH_SERVICE_URL: url,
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
  return { request, reads, writes, activities, participants }
}
