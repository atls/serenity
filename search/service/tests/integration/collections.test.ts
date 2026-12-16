import 'reflect-metadata'

import assert                           from 'node:assert/strict'
import { randomUUID }                   from 'node:crypto'
import { it }                           from 'node:test'

import { TypesenseModule }              from '@atls/nestjs-typesense'
import { TypesenseCollections }         from '@atls/nestjs-typesense'
import { TypesenseSchemaMismatchError } from '@atls/nestjs-typesense'
import { Module }                       from '@nestjs/common'
import { NestFactory }                  from '@nestjs/core'
import { TerminusModule }               from '@nestjs/terminus'
import { Client }                       from 'typesense'
import { Errors }                       from 'typesense'

import { SearchCollections }            from '../../src/config.js'
import { ProjectSearchController }      from '../../src/controllers/index.js'
import { SpecialistSearchController }   from '../../src/controllers/index.js'
import { HealthController }             from '../../src/health/health.controller.js'
import { options }                      from '../../src/config.js'
import { sources }                      from './sources.js'
const url = process.env.TYPESENSE_TEST_URL
const apiKey = process.env.TYPESENSE_TEST_API_KEY
it(
  'checks real collections, concurrent setup, Cyrillic search, replay, filters and recovery',
  { skip: !url && !apiKey ? 'requires an isolated local Typesense server' : false },
  async (t) => {
    assert.ok(url && apiKey)
    const endpoint = new URL(url)
    assert.equal(endpoint.hostname, '127.0.0.1')
    assert.equal(endpoint.protocol, 'http:')
    const prefix = randomUUID()
    const names = { projects: `${prefix}-projects`, specialists: `${prefix}-specialists` }
    const config = options({ TYPESENSE_URL: url, TYPESENSE_API_KEY: apiKey }, names)
    const { collections } = config
    const registration = TypesenseModule.register({ ...config, mode: 'off' })
    const data = await sources(t)
    const { ProjectDataService, SpecialistDataService } =
      await import('../../src/services/index.js')
    const { sources: clients } = await import('../../src/services/sources.js')
    @Module({
      imports: [registration, TerminusModule, clients],
      providers: [
        { provide: SearchCollections, useValue: names },
        ProjectDataService,
        SpecialistDataService,
      ],
      controllers: [HealthController],
    })
    class TestModule {}
    const bootstrap = async () => {
      const app = await NestFactory.create(TestModule, { logger: false, abortOnError: false })
      await app.listen(0, '127.0.0.1')
      t.after(async () => app.close())
      return app
    }
    const [one, two] = await Promise.all([bootstrap(), bootstrap()])
    const first = one.get(TypesenseCollections)
    const second = two.get(TypesenseCollections)
    const client = one.get(Client)
    const base = await one.getUrl()
    const ready = async () => (await fetch(`${base}/health/ready`)).status
    assert.equal(await ready(), 503)
    await Promise.all([first.ensure(), second.ensure()])
    t.after(async () => {
      await Promise.all(collections.map(async (schema) => client.collections(schema.name).delete()))
    })
    await second.verify()
    assert.equal(await ready(), 200)
    const [projects, specialists] = collections
    const docs = client.collections(projects.name).documents()
    const entry = {
      id: 'P1',
      categoryId: 'a',
      category: 'Ремонт',
      name: 'Укладка паркета',
      description: 'Пол',
      status: 'published',
    }
    const ordersIndex = one.get(ProjectDataService)
    const peopleIndex = two.get(SpecialistDataService)
    data.projects = [
      entry,
      { ...entry, id: 'P2', categoryId: 'b' },
      { ...entry, id: 'P3', status: 'completed' },
      { ...entry, id: 'P4', status: 'draft' },
    ]
    data.specialists = [
      { id: 's1', description: 'Сварка металла', specialisation: { main: ['a'], additional: [] } },
    ]
    data.categories = [
      { id: 'a', name: 'Ремонт' },
      { id: 'b', name: 'Отделка' },
    ]
    await Promise.all(['P1', 'P2', 'P3', 'P4'].map(async (id) => ordersIndex.handle(id)))
    await ordersIndex.handle('P1')
    await peopleIndex.handle('s1')
    data.specialists = [
      {
        id: 's1',
        description: 'Сварка металла',
        specialisation: { main: ['a', 'unknown'], additional: [] },
      },
    ]
    await assert.rejects(peopleIndex.handle('s1'), /incomplete/u)
    await docs.upsert({ ...entry, id: 'P4', status: 'draft' })
    const orders = new ProjectSearchController(client, names)
    const people = new SpecialistSearchController(client, names)
    const match = await orders.searchProjects({
      query: 'паркет',
      filters: { categoryId: 'a', status: 'published' },
    })
    assert.deepEqual(
      match.rows.map((row) => row.id),
      ['P1']
    )
    assert.ok(Number.isFinite(match.rows[0].score))
    const page = await orders.searchProjects({ query: 'паркет', pager: { take: 2, offset: 0 } })
    const rest = await orders.searchProjects({ query: 'паркет', pager: { take: 2, offset: 2 } })
    assert.equal(page.pageInfo.hasNext, true)
    assert.equal(rest.pageInfo.hasNext, false)
    assert.deepEqual([...page.rows, ...rest.rows].map((row) => row.id).sort(), ['P1', 'P2', 'P3'])
    assert.deepEqual((await orders.searchProjects({ filters: { status: 'draft' } })).rows, [])
    assert.deepEqual(
      (
        await people.searchSpecialists({ query: 'сварка', filters: { specialisationId: 'a' } })
      ).rows.map((row) => row.id),
      ['s1']
    )
    assert.deepEqual(
      (await people.searchSpecialists({ filters: { specialisationId: 'b' } })).rows,
      []
    )
    await assert.rejects(
      docs.import([entry, { id: 'invalid', name: 'bad' }], { action: 'upsert', throwOnFail: true }),
      Errors.ImportError
    )
    data.projects = data.projects.filter((project) => project.id !== 'P1')
    await ordersIndex.handle('P1')
    await ordersIndex.handle('P1')
    assert.deepEqual((await orders.searchProjects({ filters: { id: ['P1'] } })).rows, [])
    await client.collections(specialists.name).delete()
    await client
      .collections()
      .create({ name: specialists.name, fields: [{ name: 'description', type: 'int32' }] })
    await assert.rejects(second.verify(), TypesenseSchemaMismatchError)
    assert.equal(await ready(), 503)
    assert.equal((await fetch(`${base}/health/alive`)).status, 200)
    await client.collections(specialists.name).delete()
    await second.ensure()
    await first.verify()
    assert.equal(await ready(), 200)
    assert.equal((await orders.searchProjects({ query: '*' })).rows.length, 2)
    data.specialists = Array.from({ length: 51 }, (_, i) => ({
      id: `s${i + 1}`,
      description: 'Монтаж',
      specialisation: { main: ['b'] },
    }))
    await client.collections(projects.name).delete()
    await first.ensure()
    await docs.upsert({ ...entry, id: 'obsolete' })
    await ordersIndex.rebuild()
    await peopleIndex.rebuild()
    const published = async () =>
      (await orders.searchProjects({ filters: { status: 'published' } })).rows.map((row) => row.id)
    assert.deepEqual(await published(), ['P2'])
    const category = async (id: string) =>
      (
        await people.searchSpecialists({ filters: { specialisationId: id }, pager: { take: 100 } })
      ).rows.map((row) => row.id)
    assert.deepEqual(new Set(await category('b')), new Set(data.specialists.map((row) => row.id)))
    data.specialists[0].specialisation = { main: ['a'] }
    await peopleIndex.handle('s1')
    await peopleIndex.handle('s1')
    assert.deepEqual(await category('a'), ['s1'])
    assert.equal((await category('b')).length, 50)
    await ordersIndex.rebuild()
    await peopleIndex.rebuild()
    assert.deepEqual(await category('a'), ['s1'])
    assert.equal((await category('b')).length, 50)
    assert.deepEqual(await published(), ['P2'])
    assert.equal((await client.collections(projects.name).retrieve()).num_documents, 2)
    data.projects[0].status = 'selected'
    await ordersIndex.handle('P2')
    assert.deepEqual(await published(), [])
    data.projects[0].status = 'published'
    await ordersIndex.handle('P2')
    assert.deepEqual(await published(), ['P2'])
    data.categories = []
    await assert.rejects(ordersIndex.rebuild(), /incomplete/u)
    assert.deepEqual(await published(), ['P2'])
  }
)
