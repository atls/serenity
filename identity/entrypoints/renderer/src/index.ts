import { createServer }  from 'node:http'
import { fileURLToPath } from 'node:url'

import next              from 'next'

const app = next({
  dev: process.env.NODE_ENV !== 'production',
  dir: fileURLToPath(new URL('../', import.meta.url)),
})
await app.prepare()
const handler = app.getRequestHandler()
createServer((request, response) => {
  handler(request, response).catch(() => {
    if (!response.headersSent) response.writeHead(500)
    response.end()
  })
}).listen(Number(process.env.PORT ?? 3000))
