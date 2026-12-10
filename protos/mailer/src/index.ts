import type { ClientOptions }         from '@nestjs/microservices'
import type { GrpcOptions }           from '@nestjs/microservices'

import { dirname }                    from 'node:path'

import { Transport }                  from '@nestjs/microservices'

import { PROTO_PATH as COMMON_PROTO } from '@protos/common'
import { resolveProtoPath }           from '@protos/common'

export const PROTO_PATH = resolveProtoPath('@protos/mailer', 'mailer.proto', import.meta.resolve)

export const clientOptions: ClientOptions = {
  transport: Transport.GRPC,
  options: {
    package: 'mailer',
    url: process.env.MAILER_SERVICE_URL || 'mailer-service:50051',
    protoPath: PROTO_PATH,
    loader: {
      arrays: true,
      includeDirs: [dirname(COMMON_PROTO)],
    },
  },
}

export const serverOptions: GrpcOptions = {
  transport: Transport.GRPC,
  options: {
    package: 'mailer',
    url: process.env.MAILER_SERVICE_URL || '0.0.0.0:50051',
    protoPath: PROTO_PATH,
    loader: {
      arrays: true,
      includeDirs: [dirname(COMMON_PROTO)],
    },
  },
}
