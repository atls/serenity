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
    const { SEARCH_EVENTS_CLIENT, PersistenceModule } = await import('@collaboration/persistence')
    await PersistenceModule.migrate()
    const testing = await Test.createTestingModule({ imports: [ServiceModule] })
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
      const service = client.getService<collaboration.CollaborationService>('CollaborationService')
      const customerId = randomUUID()
      const specialistId = randomUUID()
      const { result: project } = await firstValueFrom(
        service
          .createProject({
            customerId,
            categoryId: randomUUID(),
            name: 'Repair',
            description: 'Repair',
            photos: [],
            address: 'Street',
            beginningOfWork: 'soon',
            budget: 10,
            legalEntitiesOnly: false,
          })
          .pipe(timeout(5000))
      )
      assert.equal(project?.id, 'P000001')
      const projectId = project.id
      const draft = await firstValueFrom(
        service.addProjectReply({ projectId, specialistId, message: 'Early' }).pipe(timeout(5000))
      )
      assert.ok(draft.errors?.projectId)
      assert.ok(!draft.result)
      const publication = await firstValueFrom(
        service.publishProject({ projectId, customerId }).pipe(timeout(5000))
      )
      assert.equal(publication.result?.status, 'published')
      const { result: reply } = await firstValueFrom(
        service
          .addProjectReply({
            projectId: project.id,
            specialistId,
            message: 'Available',
          })
          .pipe(timeout(5000))
      )
      assert.ok(reply?.id)
      assert.equal(reply.projectId, project.id)
      const replyId = reply.id
      const wrong = await firstValueFrom(
        service.chooseSpecialist({ replyId, customerId: randomUUID() }).pipe(timeout(5000))
      )
      assert.ok(!wrong.result)
      const selected = await firstValueFrom(
        service.chooseSpecialist({ replyId, customerId }).pipe(timeout(5000))
      )
      assert.equal(selected.result?.status, 'selected')
      const denied = await firstValueFrom(
        service.confirmProjectReply({ projectId, specialistId: randomUUID() }).pipe(timeout(5000))
      )
      assert.ok(!denied.result)
      const rejected = await firstValueFrom(
        service.rejectProjectReply({ projectId, specialistId }).pipe(timeout(5000))
      )
      assert.equal(rejected.result?.status, 'rejected')
      const stale = await firstValueFrom(
        service.confirmProjectReply({ projectId, specialistId }).pipe(timeout(5000))
      )
      assert.ok(!stale.result)
    } finally {
      proxy.close()
      await app.close()
    }
  } finally {
    await run(join(bindir, 'pg_ctl'), ['-D', data, '-m', 'fast', '-w', 'stop'])
  }
})
