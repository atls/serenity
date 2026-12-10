import type { ServiceClientConstructor } from '@grpc/grpc-js'
import type { GrpcOptions }              from '@nestjs/microservices'

import { dirname }                       from 'node:path'

import { Transport }                     from '@nestjs/microservices'
import { loadSync }                      from '@grpc/proto-loader'
import grpc                              from '@grpc/grpc-js'

import { PROTO_PATH as COMMON_PROTO }    from '@protos/common'
import { resolveProtoPath }              from '@protos/common'

export const PROTO_PATH = resolveProtoPath(
  '@protos/identity',
  'identity.proto',
  import.meta.resolve
)

export const clientOptions = {
  transport: Transport.GRPC,
  options: {
    package: 'identity',
    url: process.env.IDENTITY_SERVICE_URL || 'identity-service:50051',
    protoPath: PROTO_PATH,
    loader: {
      arrays: true,
      includeDirs: [dirname(COMMON_PROTO)],
    },
  },
} satisfies GrpcOptions

export const serverOptions = {
  transport: Transport.GRPC,
  options: {
    package: 'identity',
    url: process.env.IDENTITY_SERVICE_URL || '0.0.0.0:50051',
    protoPath: PROTO_PATH,
    loader: {
      arrays: true,
      includeDirs: [dirname(COMMON_PROTO)],
    },
  },
} satisfies GrpcOptions

export const createIdentityService = () => {
  // eslint-disable-next-line n/no-sync -- The exported factory returns a client synchronously.
  const packageDefinition = loadSync(clientOptions.options.protoPath, clientOptions.options.loader)
  const { identity } = grpc.loadPackageDefinition(packageDefinition)
  const client =
    typeof identity === 'object' && 'IdentityService' in identity
      ? identity.IdentityService
      : undefined
  if (typeof client !== 'function')
    throw new TypeError('IdentityService missing from identity.proto')
  const IdentityService: ServiceClientConstructor = client
  return new IdentityService(clientOptions.options.url, grpc.credentials.createInsecure())
}
