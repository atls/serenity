import type { GrpcOptions } from '@nestjs/microservices'

import { NestFactory }      from '@nestjs/core'
import { Transport }        from '@nestjs/microservices'
import { ExpressAdapter }   from '@nestjs/platform-express'

import { serverOptions }    from '@protos/search'

import { ServiceModule }    from './module.js'

const bootstrap = async () => {
  const app = await NestFactory.create(ServiceModule, new ExpressAdapter())
  const port = Number(process.env.PORT || 3000)
  const busUrl =
    process.env.BUS_URL || 'amqp://local:password@rabbitmq:5672/?heartbeat=30&frameMax=8192'

  app.connectMicroservice<GrpcOptions>(serverOptions as GrpcOptions)
  app.connectMicroservice({
    transport: Transport.RMQ,
    options: {
      urls: [busUrl],
      queue: process.env.SEARCH_EVENTS_QUEUE || 'search',
    },
  })

  await app.init()
  await app.startAllMicroservices()
  await app.listen(port)
}

bootstrap()
