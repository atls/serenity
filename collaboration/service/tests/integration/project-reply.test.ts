import 'reflect-metadata'

import type { ClientGrpc }    from '@nestjs/microservices'
import type { collaboration } from '@protos/interfaces'

import assert                 from 'node:assert/strict'
import { execFile }           from 'node:child_process'
import { randomUUID }         from 'node:crypto'
import { mkdtemp }            from 'node:fs/promises'
import { mkdir }              from 'node:fs/promises'
import { rm }                 from 'node:fs/promises'
import { tmpdir }             from 'node:os'
import { join }               from 'node:path'
import { it }                 from 'node:test'
import { promisify }          from 'node:util'

import { ClientProxyFactory } from '@nestjs/microservices'
import { Test }               from '@nestjs/testing'
import grpc                   from '@grpc/grpc-js'
import { firstValueFrom }     from 'rxjs'
import { of }                 from 'rxjs'
import { timeout }            from 'rxjs'

import { clientOptions }      from '@protos/collaboration'
import { serverOptions }      from '@protos/collaboration'

const run = promisify(execFile)

it('creates a project and its first reply over gRPC', async (t) => {
  const bindir = (await run('pg_config', ['--bindir'], { encoding: 'utf8' })).stdout.trim()
  const root = await mkdtemp(join(tmpdir(), 'collab-'))
  t.after(async () => rm(root, { force: true, recursive: true }))
  const data = join(root, 'pg')
  const socket = join(root, 'socket')
  await mkdir(socket)
  const user = 'collab_test'
  const database = 'collab_test'
  await run(join(bindir, 'initdb'), ['-D', data, '-U', user, '-A', 'trust', '--no-locale'])
  await run(join(bindir, 'pg_ctl'), [
    '-D',
    data,
    '-l',
    join(root, 'postgres.log'),
    '-o',
    `-k ${socket} -c listen_addresses=''`,
    '-w',
    'start',
  ])
  try {
    Object.assign(process.env, {
      DB_HOST: socket,
      DB_PORT: '5432',
      DB_NAME: database,
      DB_USERNAME: user,
    })
    await run(join(bindir, 'createdb'), ['-h', socket, '-U', user, database])
    const { ServiceModule } = await import('../../src/module.js')
    const { OrderAccess, CategoryLookup } = await import('@collaboration/application')
    const { SEARCH_EVENTS_CLIENT, PersistenceModule } = await import('@collaboration/persistence')
    await PersistenceModule.migrate()
    const testing = await Test.createTestingModule({ imports: [ServiceModule] })
      .overrideProvider(CategoryLookup)
      .useValue({ contains: async () => true })
      .overrideProvider(OrderAccess)
      .useValue({
        role: async () => true,
        project: async (id: string, project: { customerId: string }, action: string) =>
          action === 'reply' ? id !== project.customerId : id === project.customerId,
        participants: async () => true,
        reply: async () => true,
        discussion: async () => true,
      })
      .overrideProvider(SEARCH_EVENTS_CLIENT)
      .useValue({ emit: () => of(undefined) })
      .compile()
    const url = `unix:${join(root, 'collaboration.sock')}`
    const app = testing.createNestMicroservice({
      ...serverOptions,
      options: { ...serverOptions.options, url },
    })
    const proxy = ClientProxyFactory.create({
      ...clientOptions,
      options: { ...clientOptions.options, url },
    })
    try {
      await app.listen()
      const client: ClientGrpc = proxy
      type Service = collaboration.CollaborationService
      const service = client.getService<
        Pick<Service, 'addProjectReply' | 'createProject' | 'publishProject'> & {
          getReplies: (
            request: collaboration.GetRepliesRequest,
            metadata?: grpc.Metadata
          ) => ReturnType<Service['getReplies']>
        }
      >('CollaborationService')
      const customerId = randomUUID()
      const create = async () =>
        firstValueFrom(
          service
            .createProject({
              customerId,
              categoryId: randomUUID(),
              name: 'Repair',
              worksheet: '{}',
              description: 'Repair',
              photos: [],
              address: 'Street',
              beginningOfWork: 'soon',
              budget: 10,
              legalEntitiesOnly: false,
            })
            .pipe(timeout(5000))
        )
      const { result: project } = await create()
      assert.equal(project?.id, 'P000001')
      await assert.rejects(
        firstValueFrom(service.publishProject({ projectId: project.id, customerId: randomUUID() })),
        { code: 7 }
      )
      const publish = async () =>
        firstValueFrom(
          service.publishProject({ projectId: project.id, customerId }).pipe(timeout(5000))
        )
      const [left, right] = await Promise.all([publish(), publish()])
      assert.equal(left.result?.id, project.id)
      assert.equal(left.result.status, 'published')
      assert.ok(left.result.publicationDate)
      assert.equal(right.result?.publicationDate, left.result.publicationDate)
      assert.equal(right.result.id, project.id)
      const specialistId = randomUUID()
      const input = { projectId: project.id, specialistId, message: 'Available' }
      const submit = async () => firstValueFrom(service.addProjectReply(input).pipe(timeout(5000)))
      const [{ result: reply }, { result: repeated }] = await Promise.all([submit(), submit()])
      assert.equal(reply?.id, repeated?.id)
      assert.equal(reply?.discussion?.messages?.length, 1)
      assert.equal(reply.discussion.messages[0].id, repeated?.discussion?.messages?.[0]?.id)
      const conflict = await firstValueFrom(
        service.addProjectReply({ ...input, message: 'Another' })
      )
      assert.ok(conflict.errors?.message)
      assert.ok(reply.id)
      assert.equal(reply.projectId, project.id)
      const anonymous = await firstValueFrom(service.getReplies({ filters: { id: [reply.id] } }))
      assert.deepEqual(anonymous.rows, [])
      const metadata = new grpc.Metadata()
      metadata.set('serenity-participant', customerId)
      const owned = await firstValueFrom(
        service.getReplies({ filters: { id: [reply.id] } }, metadata)
      )
      assert.equal(owned.rows?.[0]?.discussion?.messages?.[0]?.content, 'Available')
      metadata.add('serenity-participant', randomUUID())
      const ambiguous = await firstValueFrom(
        service.getReplies({ filters: { id: [reply.id] } }, metadata)
      )
      assert.deepEqual(ambiguous.rows, [])
      await t.test(
        'returns only the authenticated specialist’s replies, newest first across projects',
        async () => {
          const member = new grpc.Metadata()
          member.set('serenity-participant', specialistId)
          const later = async () => {
            const { result } = await create()
            assert.ok(result?.id)
            await firstValueFrom(service.publishProject({ projectId: result.id, customerId }))
            await firstValueFrom(service.addProjectReply({ ...input, projectId: result.id }))
            return result.id
          }
          const second = await later()
          const third = await later()
          await firstValueFrom(service.addProjectReply({ ...input, specialistId: randomUUID() }))
          const own = await firstValueFrom(
            service.getReplies({ filters: { specialistId: [specialistId] } }, member)
          )
          assert.deepEqual(
            own.rows?.map((row) => row.projectId),
            [third, second, project.id]
          )
          const unrelated = new grpc.Metadata()
          unrelated.set('serenity-participant', randomUUID())
          const other = await firstValueFrom(
            service.getReplies({ filters: { specialistId: [specialistId] } }, unrelated)
          )
          assert.deepEqual(other.rows, [])
        }
      )
    } finally {
      proxy.close()
      await app.close()
    }
  } finally {
    await run(join(bindir, 'pg_ctl'), ['-D', data, '-m', 'fast', '-w', 'stop'])
  }
})
