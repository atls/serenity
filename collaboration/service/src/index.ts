import type { GrpcOptions } from '@nestjs/microservices'

import { NestFactory }      from '@nestjs/core'

import { serverOptions }    from '@protos/collaboration'

import { ServiceModule }    from './module.js'

const bootstrap = async () => {
  const app = await NestFactory.createMicroservice<GrpcOptions>(
    ServiceModule,
    serverOptions as GrpcOptions
  )
  await app.listen()
}

await bootstrap()
