import type { GrpcOptions } from '@nestjs/microservices'

import { NestFactory }      from '@nestjs/core'
import { useContainer }     from 'class-validator'

import { serverOptions }    from '@protos/identity'

import { ServiceModule }    from './module.js'

const bootstrap = async () => {
  const app = await NestFactory.createMicroservice<GrpcOptions>(
    ServiceModule,
    serverOptions as GrpcOptions
  )

  // eslint-disable-next-line react-hooks/rules-of-hooks
  useContainer(app.select(ServiceModule), {
    fallback: true,
    fallbackOnErrors: true,
  })

  await app.listen()
}

bootstrap()
