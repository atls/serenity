import 'reflect-metadata'

import type { IncomingMessage }       from 'node:http'
import type { ServerResponse }        from 'node:http'

import assert                         from 'node:assert/strict'
import { once }                       from 'node:events'
import { createServer }               from 'node:http'
import { it }                         from 'node:test'

import { Module }                     from '@nestjs/common'
import { NestFactory }                from '@nestjs/core'
import { ElasticsearchModule }        from '@nestjs/elasticsearch'
import { ExpressAdapter }             from '@nestjs/platform-express'
import { TerminusModule }             from '@nestjs/terminus'

import { ProjectSearchController }    from '../../src/controllers/project-search.controller.js'
import { SpecialistSearchController } from '../../src/controllers/specialist-search.controller.js'
import { HealthController }           from '../../src/health/health.controller.js'
import { ProjectIndexService }        from '../../src/services/project-index.service.js'
import { SpecialistIndexService }     from '../../src/services/specialist-index.service.js'

it('creates typeless mappings, reads Elasticsearch scores and separates readiness from liveness', async (t) => {
  const mappings = new Map<string, unknown>()
  const existing = new Set(['/specialists'])
  const searches = new Map<string, unknown>()
  let reachable = true
  const handleElastic = async (req: IncomingMessage, res: ServerResponse) => {
    res.setHeader('content-type', 'application/json')
    res.setHeader('x-elastic-product', 'Elasticsearch')
    const path = req.url?.split('?')[0] ?? ''
    if (path === '/') {
      res.statusCode = reachable ? 200 : 503
      res.end(
        JSON.stringify({
          version: { number: '7.17.0', build_flavor: 'default' },
          tagline: 'You Know, for Search',
        })
      )
      return
    }
    const chunks: Array<Buffer> = []
    for await (const chunk of req) {
      if (!Buffer.isBuffer(chunk)) throw new TypeError('Expected a binary HTTP body')
      chunks.push(chunk)
    }
    const raw = Buffer.concat(chunks).toString()
    if (req.method === 'HEAD') {
      res.statusCode = existing.has(path) ? 200 : 404
      res.end()
      return
    }
    if (req.method === 'PUT' && path.endsWith('/_mapping')) {
      mappings.set(path, JSON.parse(raw))
      res.end('{"acknowledged":true}')
      return
    }
    if (req.method === 'PUT' && !existing.has(path)) {
      existing.add(path)
      res.end('{"acknowledged":true}')
      return
    }
    if (req.method === 'POST' && path.endsWith('/_search')) {
      searches.set(path, JSON.parse(raw))
      res.end('{"hits":{"hits":[{"_id":"fixture","_score":2.5}]}}')
      return
    }
    res.statusCode = 400
    res.end('{"error":"unexpected request"}')
  }
  const elastic = createServer((req, res) => {
    handleElastic(req, res).catch((error: unknown) => {
      res.destroy(error instanceof Error ? error : undefined)
    })
  })
  elastic.listen(0, '127.0.0.1')
  await once(elastic, 'listening')
  t.after(
    async () =>
      new Promise<void>((resolve, reject) => {
        elastic.close((error) => {
          if (error) reject(error)
          else resolve()
        })
      })
  )
  const address = elastic.address()
  assert.ok(address && typeof address !== 'string')
  @Module({
    imports: [
      TerminusModule,
      ElasticsearchModule.register({ node: `http://127.0.0.1:${address.port}` }),
    ],
    controllers: [HealthController, ProjectSearchController, SpecialistSearchController],
    providers: [ProjectIndexService, SpecialistIndexService],
  })
  class SearchTestModule {}
  const app = await NestFactory.create(SearchTestModule, new ExpressAdapter(), {
    logger: false,
    abortOnError: false,
  })
  try {
    await app.listen(0, '127.0.0.1')
    const base = await app.getUrl()
    assert.deepEqual([...existing].sort(), ['/projects', '/specialists'])
    assert.deepEqual([...mappings.keys()].sort(), ['/projects/_mapping', '/specialists/_mapping'])
    assert.equal((await fetch(`${base}/health/ready`)).status, 200)
    const hits = { rows: [{ id: 'fixture', score: 2.5 }] }
    assert.deepEqual(
      await app.get(ProjectSearchController).searchProjects({
        query: 'repair',
        filters: { categoryId: 'category', status: 'published' },
      }),
      hits
    )
    assert.deepEqual(
      await app
        .get(SpecialistSearchController)
        .searchSpecialists({ filters: { specialisationId: 'category' } }),
      hits
    )
    assert.deepEqual(searches.get('/projects/_search'), {
      query: {
        bool: {
          must: [{ multi_match: { query: 'repair', fields: ['name', 'description', 'category'] } }],
          filter: [{ term: { categoryId: 'category' } }, { term: { status: 'published' } }],
        },
      },
    })
    reachable = false
    const down = await fetch(`${base}/health/ready`)
    assert.equal(down.status, 503)
    assert.equal((await down.json()).error.elasticsearch.status, 'down')
    assert.equal((await fetch(`${base}/health/alive`)).status, 200)
  } finally {
    await app.close()
  }
})
