import 'reflect-metadata'

import assert                         from 'node:assert/strict'
import { once }                       from 'node:events'
import { createServer }               from 'node:http'
import { it }                         from 'node:test'

import { TypesenseModule }            from '@atls/nestjs-typesense'
import { Module }                     from '@nestjs/common'
import { NestFactory }                from '@nestjs/core'
import { ExpressAdapter }             from '@nestjs/platform-express'
import { TerminusModule }             from '@nestjs/terminus'

import { ErrorReportingInterceptor }  from '@serenity/error-reporting/nest'

import { SearchCollections }          from '../../src/config.js'
import { ProjectSearchController }    from '../../src/controllers/index.js'
import { SpecialistSearchController } from '../../src/controllers/index.js'
import { HealthController }           from '../../src/health/health.controller.js'
import { collections }                from '../../src/config.js'
import { options }                    from '../../src/config.js'

it('requires credentials, probes both collections and keeps gRPC filters separate from text', async (t) => {
  assert.throws(() => options({}), /TYPESENSE_API_KEY/u)
  const queries = new Map<string, URLSearchParams>()
  let denied = true
  let unreachable = false
  const server = createServer()
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  t.after(() => server.close())
  const address = server.address()
  assert.ok(address && typeof address !== 'string')
  const config = options({
    TYPESENSE_URL: `http://127.0.0.1:${address.port}`,
    TYPESENSE_API_KEY: 'test',
  })
  server.on('request', (req, res) => {
    const { pathname, searchParams } = new URL(req.url ?? '/', 'http://localhost')
    res.setHeader('content-type', 'application/json')
    if (unreachable || req.headers['x-typesense-api-key'] !== 'test') {
      res.statusCode = unreachable ? 503 : 401
      res.end('{}')
      return
    }
    const schema = config.collections.find((item) => pathname === `/collections/${item.name}`)
    if (schema) {
      res.end(JSON.stringify(schema))
      return
    }
    if (pathname.endsWith('/documents/search')) {
      queries.set(pathname, searchParams)
      if (denied && pathname.includes('/specialists/')) {
        res.statusCode = 403
        res.end('{}')
        return
      }
      res.end(
        JSON.stringify({ found: 4, hits: [{ document: { id: 'fixture' }, text_match: 100 }] })
      )
      return
    }
    res.statusCode = 404
    res.end('{}')
  })
  @Module({
    imports: [TerminusModule, TypesenseModule.register(config)],
    providers: [{ provide: SearchCollections, useValue: collections }],
    controllers: [HealthController, ProjectSearchController, SpecialistSearchController],
  })
  class SearchTestModule {}
  const app = await NestFactory.create(SearchTestModule, new ExpressAdapter(), {
    logger: false,
    abortOnError: false,
  })
  t.after(async () => app.close())
  app.useGlobalInterceptors(new ErrorReportingInterceptor())
  await app.listen(0, '127.0.0.1')
  const base = await app.getUrl()
  const ready = async () => fetch(`${base}/health/ready`)
  assert.equal((await ready()).status, 503)
  denied = false
  assert.equal((await ready()).status, 200)
  const projects = app.get(ProjectSearchController)
  const page = await projects.searchProjects({
    query: 'repair',
    filters: { categoryId: 'category', status: 'published' },
    pager: { offset: 1, take: 1 },
  })
  assert.deepEqual(page, { rows: [{ id: 'fixture', score: 100 }], pageInfo: { hasNext: true } })
  const params = queries.get('/collections/projects/documents/search')
  assert.ok(params)
  assert.equal(params.get('q'), 'repair')
  assert.equal(
    params.get('filter_by'),
    'status:!=draft && categoryId:=category && status:=published'
  )
  assert.equal(params.get('offset'), '1')
  assert.equal(params.get('limit'), '1')
  await assert.rejects(
    projects.searchProjects({ filters: { categoryId: 'one || id:!=two' } }),
    /Invalid search filter/u
  )
  const specialists = app.get(SpecialistSearchController)
  await specialists.searchSpecialists({ filters: { specialisationId: 'category' } })
  const people = queries.get('/collections/specialists/documents/search')
  assert.ok(people)
  assert.equal(people.get('q'), '*')
  assert.equal(people.get('filter_by'), 'specialisationId:=category')
  unreachable = true
  const down = await ready()
  assert.equal(down.status, 503)
  assert.equal((await down.json()).error.typesense.status, 'down')
  assert.equal((await fetch(`${base}/health/alive`)).status, 200)
  unreachable = false
  assert.equal((await ready()).status, 200)
})
