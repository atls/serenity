import { NestFactory }       from '@nestjs/core'

import { ApplicationModule } from './module.js'

const bootstrap = async () => {
  const app = await NestFactory.create(ApplicationModule)

  await app.listen(Number(process.env.PORT || 3000))

  if (import.meta.webpackHot) {
    import.meta.webpackHot.accept()
    import.meta.webpackHot.dispose(async () => app.close())
  }
}

bootstrap()
