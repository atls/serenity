import express        from 'express'
import next           from 'next'
import path           from 'path'

import { renderMail } from './render-mail.js'
import { getSending } from './services.js'

const bootstrap = async () => {
  const app = next({
    dev: process.env.NODE_ENV !== 'production',
    dir: path.resolve(import.meta.dirname, '..'),
  })

  const handle = app.getRequestHandler()

  await app.prepare()

  const server = express()

  server.get('/_render/:template', (req, res, next) => {
    try {
      res.send(renderMail(req.params.template, req.query, `${process.env.WEB_VERSION_URL}/${req.query.sendingId}`))
    } catch (error) {
      next(error)
    }
  })

  server.get('/s/:id', async (req, res, next) => {
    try {
      const { id, template, payload } = await getSending(req.params.id)
      res.send(renderMail(template, JSON.parse(payload), `${process.env.WEB_VERSION_URL}/${id}`))
    } catch (error) {
      next(error)
    }
  })

  server.get('*', (req, res) => handle(req, res))

  server.listen(process.env.PORT || 3000)
}

bootstrap()
