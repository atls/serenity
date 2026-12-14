import { NestFactory }               from '@nestjs/core'

import { ErrorReportingInterceptor } from '@serenity/error-reporting/nest'
import { initializeServerReporting } from '@serenity/error-reporting/server'

import { ApplicationModule }         from './module.js'

const bootstrap = async () => {
  initializeServerReporting('private-gateway')

  const app = await NestFactory.create(ApplicationModule)
  app.useGlobalInterceptors(new ErrorReportingInterceptor())

  await app.listen(Number(process.env.PORT || 3000))

  if (import.meta.webpackHot) {
    import.meta.webpackHot.accept()
    import.meta.webpackHot.dispose(async () => app.close())
  }
}

bootstrap()
