import 'reflect-metadata'

import assert              from 'node:assert/strict'
import { execFile }        from 'node:child_process'
import { randomUUID }      from 'node:crypto'
import { mkdtemp }         from 'node:fs/promises'
import { mkdir }           from 'node:fs/promises'
import { rm }              from 'node:fs/promises'
import { tmpdir }          from 'node:os'
import { join }            from 'node:path'
import { it }              from 'node:test'
import { promisify }       from 'node:util'

import { Test }            from '@nestjs/testing'
import { of }              from 'rxjs'

import { FormOfWork }      from '@collaboration/domain'
import { BeginningOfWork } from '@collaboration/domain'
import { ReplyStatus }     from '@collaboration/domain'

const run = promisify(execFile)

it('creates a project and a linked specialist reply with its discussion', async (t) => {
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
    const {
      ApplicationModule,
      CreateProjectCommand,
      CustomerService,
      ProjectService,
      SpecialistService,
      ReplyQueriesService,
      ReplyService,
    } = await import('../../src/index.js')
    const { PersistenceModule } = await import('@collaboration/persistence')
    const events: Array<string> = []
    const createApp = async () =>
      Test.createTestingModule({ imports: [ApplicationModule] })
        .overrideProvider('SEARCH_EVENTS_CLIENT')
        .useValue({
          emit: (topic: string) => {
            events.push(topic)
            return of(undefined)
          },
        })
        .compile()
    await PersistenceModule.migrate()
    await PersistenceModule.migrate()
    const app = await createApp()
    const replica = await createApp()
    try {
      await Promise.all([app.init(), replica.init()])
      const { stdout } = await run(join(bindir, 'psql'), [
        '-XAt',
        '-h',
        socket,
        '-U',
        user,
        '-d',
        database,
        '-c',
        'select count(*) from collaboration_mikro_orm_migrations',
      ])
      assert.equal(stdout.trim(), '1')
      const customerId = randomUUID()
      const specialistId = randomUUID()
      await app.get(SpecialistService).update({
        id: specialistId,
        formOfWork: FormOfWork.company,
        companyName: 'Acme',
        numberOfEmployees: '4',
        mainSpecialisation: ['tiles'],
        additionalSpecialisation: [],
        description: 'Example',
      })
      const project = await app.get(CustomerService).createProject(
        Object.assign(new CreateProjectCommand(), {
          customerId,
          name: 'Home',
          categoryId: 'category',
          photos: ['a', 'b'],
          address: 'Street',
          beginningOfWork: BeginningOfWork.soon,
          budget: 50,
          legalEntitiesOnly: false,
          worksheet: '{}',
          description: 'Example',
        })
      )
      assert.equal(project.id, 'P000001')
      const orders = app.get(ProjectService)
      const customers = app.get(CustomerService)
      const replies = app.get(ReplyService)
      const projectId = project.id
      const other = randomUUID()
      const offer = { projectId, specialistId, message: 'Available' }
      assert.equal(await orders.addReply(offer), null)
      assert.equal(await customers.publishProject({ projectId, customerId: other }), null)
      await customers.publishProject({ projectId, customerId })
      assert.equal(await orders.addReply({ ...offer, specialistId: customerId }), null)
      const reply = await orders.addReply(offer)
      assert.ok(reply)
      const result = await replica
        .get(ReplyQueriesService)
        .findAll({ offset: 0, take: 1 }, { projectId: [project.id], specialistId: [specialistId] })
      assert.equal(result.rows.length, 1)
      assert.equal(result.rows[0].id, reply.id)
      assert.equal(result.rows[0].discussion.messages[0].content, 'Available')
      assert.equal(result.pageInfo.hasNext, false)
      assert.deepEqual(events, [
        'collaboration/specialist-updated',
        'collaboration/project-created',
        'collaboration/project-published',
      ])
      const replyId = reply.id
      const persisted = async () => replica.get(ReplyQueriesService).findOne(replyId)
      await t.test(
        'only participants can write and only the owner can shortlist or select',
        async () => {
          assert.equal(
            await replies.addMessage({ replyId, authorId: other, message: 'Other' }),
            null
          )
          assert.equal(
            await replies.changeStatus({ replyId, customerId: other, status: ReplyStatus.denied }),
            null
          )
          assert.equal(
            await replies.changeStatus({ replyId, customerId, status: ReplyStatus.chosen }),
            null
          )
          assert.equal(await orders.chooseSpecialist({ replyId, customerId: other }), null)
          const unchanged = await persisted()
          assert.equal(unchanged.discussion.messages.length, 1)
          assert.equal(unchanged.status, ReplyStatus.new)
          assert.ok(await replies.addMessage({ replyId, authorId: customerId, message: 'Details' }))
          assert.ok(
            await replies.changeStatus({ replyId, customerId, status: ReplyStatus.candidate })
          )
          assert.ok(await orders.chooseSpecialist({ replyId, customerId }))
        }
      )
      await t.test(
        'only the chosen specialist can respond and closed orders reject new replies',
        async () => {
          const late = { ...offer, specialistId: other }
          assert.equal(await orders.addReply(late), null)
          assert.equal(await orders.confirmReply(late), null)
          assert.equal(await orders.rejectReply(late), null)
          assert.equal((await persisted()).status, ReplyStatus.chosen)
          assert.ok(await orders.confirmReply(offer))
          assert.equal((await persisted()).status, ReplyStatus.performed)
          assert.equal(await orders.addReply(late), null)
          const completion = { projectId, customerId, rating: 5, comment: 'Great' }
          assert.equal(await customers.completeProject({ ...completion, customerId: other }), null)
          assert.ok(await customers.completeProject(completion))
          assert.equal(await orders.addReply(late), null)
          assert.equal((await persisted()).status, ReplyStatus.completed)
        }
      )
    } finally {
      await Promise.all([app.close(), replica.close()])
    }
  } finally {
    await run(join(bindir, 'pg_ctl'), ['-D', data, '-m', 'fast', '-w', 'stop'])
  }
})
