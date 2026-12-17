import { fileURLToPath } from 'node:url'

import express           from 'express'
import next              from 'next'

const bootstrap = async () => {
  const app = next({
    dev: process.env.NODE_ENV !== 'production',
    dir: fileURLToPath(new URL('../', import.meta.url)),
  })

  const handle = app.getRequestHandler()

  await app.prepare()

  const server = express()

  server.all('*', (req, res, done) => {
    handle(req, res).catch(done)
  })

  server.listen(process.env.PORT || 3000)
}

bootstrap()
