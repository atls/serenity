import type { GrpcOptions }           from '@nestjs/microservices'

import { dirname }                    from 'node:path'

import { Transport }                  from '@nestjs/microservices'

import { PROTO_PATH as COMMON_PROTO } from '@protos/common'
import { resolveProtoPath }           from '@protos/common'

export const PROTO_PATH = resolveProtoPath(
  '@protos/portfolio',
  'portfolio.proto',
  import.meta.resolve
)

export const clientOptions = {
  transport: Transport.GRPC,
  options: {
    package: 'portfolio',
    url: process.env.PORTFOLIO_SERVICE_URL || 'portfolio-service:50051',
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
    package: 'portfolio',
    url: process.env.PORTFOLIO_SERVICE_URL || '0.0.0.0:50051',
    protoPath: PROTO_PATH,
    loader: {
      arrays: true,
      includeDirs: [dirname(COMMON_PROTO)],
    },
  },
} satisfies GrpcOptions
