import { NestFactory }               from '@nestjs/core'

import { ErrorReportingInterceptor } from '@serenity/error-reporting/nest'
import { initializeServerReporting } from '@serenity/error-reporting/server'

import { ApplicationModule }         from './module.js'

const bootstrap = async () => {
  initializeServerReporting('public-gateway')

  const app = await NestFactory.create(ApplicationModule)
  app.useGlobalInterceptors(new ErrorReportingInterceptor())

  const origins = process.env.GATEWAY_CORS_ORIGINS?.split(',')
    .map((value) => value.trim())
    .filter(Boolean)
  if (origins?.length) app.enableCors({ origin: origins, credentials: true })

  await app.listen(Number(process.env.PORT || 3000))

  if (import.meta.webpackHot) {
    import.meta.webpackHot.accept()
    import.meta.webpackHot.dispose(async () => app.close())
  }
}

bootstrap()
