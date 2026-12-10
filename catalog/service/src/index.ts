import type { GrpcOptions } from '@nestjs/microservices'

import { NestFactory }      from '@nestjs/core'
import { ExpressAdapter }   from '@nestjs/platform-express'

import { serverOptions }    from '@protos/catalog'

import { ServiceModule }    from './module.js'

const bootstrap = async () => {
  const app = await NestFactory.create(ServiceModule, new ExpressAdapter())
  app.connectMicroservice<GrpcOptions>(serverOptions as GrpcOptions)
  await app.init()
  await app.startAllMicroservices()
  await app.listen(Number(process.env.PORT || 3000))
}

await bootstrap()
