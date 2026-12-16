import type { TestContext }   from 'node:test'
import type { collaboration } from '@protos/interfaces'
import type { catalog }       from '@protos/interfaces'

import { dirname }            from 'node:path'

import { load }               from '@grpc/proto-loader'
import grpc                   from '@grpc/grpc-js'

import { PROTO_PATH }         from '@protos/common'
import { resolveProtoPath }   from '@protos/common'

export const sources = async (t: TestContext) => {
  const server = new grpc.Server()
  t.after(() => {
    server.forceShutdown()
  })
  const data: {
    projects: Array<collaboration.Project>
    specialists: Array<collaboration.Specialist>
    categories: Array<catalog.Category>
  } = {
    projects: [],
    specialists: [],
    categories: [],
  }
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
  const lookup = (
      key: keyof typeof data
    ): grpc.handleUnaryCall<
      { filters?: { id?: Array<string> }; pager?: { take: number; offset?: number } },
      object
    > =>
    ({ request }, done) => {
      const ids = request.filters?.id
      const rows = ids?.length
        ? data[key].filter((row) => row.id && ids.includes(row.id))
        : data[key]
      const offset = request.pager?.offset ?? 0
      const end = offset + (request.pager?.take ?? rows.length)
      done(null, { rows: rows.slice(offset, end), pageInfo: { hasNext: end < rows.length } })
    }
  await add('catalog', 'CatalogService', { getCategories: lookup('categories') })
  await add('collaboration', 'CollaborationService', {
    getSpecialists: lookup('specialists'),
    getProjects: lookup('projects'),
  })
  const port = await new Promise<number>((resolve, reject) => {
    server.bindAsync('127.0.0.1:0', grpc.ServerCredentials.createInsecure(), (error, bound) => {
      if (error) reject(error)
      else resolve(bound)
    })
  })
  const url = `127.0.0.1:${port}`
  const { env } = process
  process.env = { ...env, CATALOG_SERVICE_URL: url, COLLABORATION_SERVICE_URL: url }
  t.after(() => {
    process.env = env
  })
  return data
}
