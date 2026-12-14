import { dirname }              from 'node:path'
import { resolve }              from 'node:path'
import { fileURLToPath }        from 'node:url'

import express                  from 'express'
import nextApp                  from 'next'

import { renderMail }           from './render-mail.js'
import { getSending }           from './services.js'
import { resolveWebVersionUrl } from './web-version-url.js'

const bootstrap = async () => {
  const app = nextApp({
    dev: process.env.NODE_ENV !== 'production',
    dir: resolve(dirname(fileURLToPath(import.meta.url)), '..'),
  })

  const handle = app.getRequestHandler()

  await app.prepare()

  const server = express()

  server.get('/_render/:template', (req, res, forwardError) => {
    try {
      const { sendingId } = req.query
      if (typeof sendingId !== 'string' || !sendingId) {
        res.sendStatus(400)
        return
      }
      res.send(renderMail(req.params.template, req.query, resolveWebVersionUrl(sendingId)))
    } catch (error) {
      forwardError(error)
    }
  })

  server.get('/s/:id', (req, res, forwardError) => {
    getSending(req.params.id)
      .then(({ id, template, payload }) => {
        res.send(renderMail(template, JSON.parse(payload), resolveWebVersionUrl(id)))
      })
      .catch(forwardError)
  })

  server.get('*', (req, res, forwardError) => {
    handle(req, res).catch(forwardError)
  })

  server.listen(process.env.PORT || 3000)
}

await bootstrap()
