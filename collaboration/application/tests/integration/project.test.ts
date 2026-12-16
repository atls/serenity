import 'reflect-metadata'

import type { Relation }   from '../../src/permissions/relations.js'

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
import { ReplyStatus }     from '@collaboration/domain'
import { BeginningOfWork } from '@collaboration/domain'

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
      ProjectQueriesService,
      ReplyService,
      DiscussionQueriesService,
      SpecialistService,
      SpecialistQueriesService,
      ReplyQueriesService,
    } = await import('../../src/index.js')
    const { PersistenceModule, ReplyEntityRepository } = await import('@collaboration/persistence')
    const { PermissionSynchronizer } =
      await import('../../src/permissions/permission-synchronizer.js')
    const { KetoRelations } = await import('../../src/permissions/keto-relations.js')
    const { identityClient } = await import('../../src/permissions/profile-roles.js')
    const { ImageOwnership } = await import('@protos/files/images')
    const { catalogClient } = await import('../../src/services/CategoryLookup.js')
    const main = randomUUID()
    const additional = randomUUID()
    const customerId = randomUUID()
    const specialistId = randomUUID()
    const otherCustomer = randomUUID()
    const otherSpecialist = randomUUID()
    const roles = new Map<string, string>([
      [customerId, 'customer'],
      [specialistId, 'specialist'],
    ])
    let incomplete = false
    let unavailable = false
    let fail = false
    let snapshot: Array<Relation> = []
    let competing: Promise<boolean> | undefined
    let duringWrite: (() => Promise<boolean>) | undefined
    const events: Array<string> = []
    const createApp = async () =>
      Test.createTestingModule({ imports: [ApplicationModule] })
        .overrideProvider(catalogClient)
        .useValue({
          getService: () => ({
            getCategories: ({ filters }: { filters: { id: Array<string> } }) =>
              of({
                rows: [main, additional]
                  .filter((id) => filters.id.includes(id))
                  .map((id) => ({ id })),
              }),
          }),
        })
        .overrideProvider(ImageOwnership)
        .useValue({
          owns: async (id: string, ids: Array<string>) =>
            id === customerId && ids.every((value) => ['a', 'b'].includes(value)),
        })
        .overrideProvider(identityClient)
        .useValue({
          getService: () => ({
            getUsers: ({ pager }: { pager: { offset: number } }) => {
              const rows = Array.from(roles, ([id, type]) => ({ id, profile: { type } }))
              return of(
                incomplete
                  ? { rows: [], pageInfo: { hasNext: true } }
                  : {
                      rows: rows.slice(pager.offset, pager.offset + 1),
                      pageInfo: { hasNext: pager.offset + 1 < rows.length },
                    }
              )
            },
          }),
        })
        .overrideProvider(KetoRelations)
        .useValue({
          configured: false,
          allows: async () => !unavailable,
          synchronize: async (relations: Array<Relation>) => {
            if (fail) throw new Error('Unavailable')
            if (duringWrite) {
              const attempt = duringWrite
              duringWrite = undefined
              competing = attempt()
              await competing
            }
            snapshot = relations
          },
        })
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
      const settings = {
        id: specialistId,
        formOfWork: FormOfWork.company,
        companyName: 'Acme',
        numberOfEmployees: '4',
        mainSpecialisation: [main],
        additionalSpecialisation: [additional],
        description: 'Example',
      }
      const specialist = app.get(SpecialistService)
      const profiles = replica.get(SpecialistQueriesService)
      await assert.rejects(specialist.update({ ...settings, id: customerId }))
      await assert.rejects(specialist.update({ ...settings, mainSpecialisation: [randomUUID()] }))
      await assert.rejects(
        specialist.update({ ...settings, additionalSpecialisation: [randomUUID()] })
      )
      await assert.rejects(specialist.update({ ...settings, companyName: '' }))
      assert.deepEqual((await profiles.findAll()).rows, [])
      await specialist.update(settings)
      const saved = (await profiles.findAll(undefined, { id: [specialistId] })).rows[0]
      assert.equal(saved.description, 'Example')
      assert.equal(saved.interaction.name, 'Acme')
      assert.equal(saved.interaction.numberOfEmployees, '4')
      assert.deepEqual(saved.specialisation.main, [main])
      assert.deepEqual(saved.specialisation.additional, [additional])
      await assert.rejects(
        app.get(CustomerService).createProject(
          Object.assign(new CreateProjectCommand(), {
            customerId,
            categoryId: main,
            worksheet: '{}',
            photos: ['foreign'],
          })
        )
      )
      await assert.rejects(
        app.get(CustomerService).createProject(
          Object.assign(new CreateProjectCommand(), {
            customerId,
            categoryId: randomUUID(),
            worksheet: '{}',
            photos: [],
          })
        ),
        /validation failed/
      )
      const project = await app.get(CustomerService).createProject(
        Object.assign(new CreateProjectCommand(), {
          customerId,
          name: 'Home',
          categoryId: main,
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
      roles.set(otherCustomer, 'customer')
      roles.set(otherSpecialist, 'specialist')
      const queries = app.get(ProjectQueriesService)
      const drafts = { customerId: [customerId] }
      assert.deepEqual((await queries.findAll(undefined, drafts)).rows, [])
      assert.deepEqual((await queries.findAll(undefined, drafts, otherCustomer)).rows, [])
      assert.equal((await queries.findAll(undefined, drafts, customerId)).rows.length, 1)
      const edit = {
        id: project.id,
        customerId,
        name: 'Updated',
        address: 'Street',
        beginningOfWork: BeginningOfWork.soon,
        budget: 100,
        legalEntitiesOnly: false,
        description: 'Draft',
        worksheet: JSON.stringify({ type: 'welding', task: { repair: true } }),
        photos: ['a'],
      }
      const commands = app.get(ProjectService)
      await commands.update(edit)
      await assert.rejects(commands.update({ ...edit, customerId: otherCustomer, name: 'Foreign' }))
      await assert.rejects(commands.update({ ...edit, name: 'Broken', worksheet: 'null' }))
      await assert.rejects(commands.update({ ...edit, name: 'Foreign image', photos: ['foreign'] }))
      const ids = { id: [project.id] }
      const read = replica.get(ProjectQueriesService)
      assert.deepEqual((await read.findAll(undefined, ids)).rows, [])
      assert.deepEqual(
        (await read.findAll(undefined, { ...ids, customerId: [customerId] }, otherCustomer)).rows,
        []
      )
      const [draft] = (
        await read.findAll(undefined, { ...ids, customerId: [customerId] }, customerId)
      ).rows
      assert.equal(draft.name, edit.name)
      assert.deepEqual(draft.photos, ['a'])
      assert.equal(draft.budget, 100)
      assert.equal(
        draft.worksheet,
        JSON.stringify({
          type: 'welding',
          needToWeld: {},
          whereToWeld: {},
          task: { repair: true },
          projectStage: {},
          requireAdditionally: {},
        })
      )
      assert.deepEqual(events, ['collaboration/specialist-updated'])
      await assert.rejects(
        app
          .get(CustomerService)
          .publishProject({ projectId: project.id, customerId: otherCustomer })
      )
      await assert.rejects(
        app
          .get(ProjectService)
          .addReply({ projectId: project.id, specialistId, message: 'Too early' })
      )
      await app.get(CustomerService).publishProject({ projectId: project.id, customerId })
      const reply = await app
        .get(ProjectService)
        .addReply({ projectId: project.id, specialistId, message: 'Available' })
      const result = await replica
        .get(ReplyQueriesService)
        .findAll(
          { offset: 0, take: 1 },
          { projectId: [project.id], specialistId: [specialistId] },
          specialistId
        )
      assert.equal(result.rows.length, 1)
      assert.equal(result.rows[0].id, reply.id)
      assert.equal(result.rows[0].discussion.messages[0].content, 'Available')
      assert.equal(result.pageInfo.hasNext, false)
      assert.deepEqual(events, [
        'collaboration/specialist-updated',
        'collaboration/project-published',
      ])
      const first = app.get(PermissionSynchronizer)
      const second = replica.get(PermissionSynchronizer)
      duringWrite = async () => second.refresh()
      assert.equal(await first.refresh(), true)
      assert.equal(await competing, false)
      const subjects = (relation: string) =>
        snapshot.filter((tuple) => tuple.relation === relation).map((tuple) => tuple.subject_id)
      assert.deepEqual(subjects('owner'), [customerId])
      assert.deepEqual(subjects('author'), [specialistId])
      assert.deepEqual(subjects('participants'), [customerId, specialistId])
      assert.equal(subjects('marketplace').length, 1)
      const replies = app.get(ReplyQueriesService)
      const messages = app.get(DiscussionQueriesService)
      const filter = { id: [reply.id] }
      assert.deepEqual((await replies.findAll(undefined, filter)).rows, [])
      assert.deepEqual((await replies.findAll(undefined, filter, otherCustomer)).rows, [])
      assert.deepEqual((await replies.findAll(undefined, filter, otherSpecialist)).rows, [])
      assert.deepEqual((await messages.findAll(undefined, undefined, otherSpecialist)).rows, [])
      assert.equal((await replies.findAll(undefined, filter, customerId)).rows.length, 1)
      await assert.rejects(
        app
          .get(ReplyService)
          .addMessage({ authorId: otherSpecialist, replyId: reply.id, message: 'No' })
      )
      unavailable = true
      assert.equal((await queries.findAll()).rows.length, 1)
      assert.deepEqual((await replies.findAll(undefined, filter, customerId)).rows, [])
      await assert.rejects(
        app.get(ProjectService).chooseSpecialist({ replyId: reply.id, customerId })
      )
      unavailable = false
      await assert.rejects(
        app.get(ProjectService).chooseSpecialist({ replyId: reply.id, customerId: otherCustomer })
      )
      const repository = app.get(ReplyEntityRepository)
      const save = repository.save.bind(repository)
      const failure = t.mock.method(repository, 'save', async (row: Parameters<typeof save>[0]) => {
        await save(row)
        throw new Error('Failure after reply write')
      })
      await assert.rejects(
        app.get(ProjectService).chooseSpecialist({ replyId: reply.id, customerId }),
        /Failure after reply write/
      )
      failure.mock.restore()
      assert.equal((await replica.get(ReplyEntityRepository).getById(reply.id)).status, 'new')
      const change = async (owner: string, status: ReplyStatus) =>
        app.get(ReplyService).changeStatus({ replyId: reply.id, customerId: owner, status })
      await change(customerId, ReplyStatus.denied)
      await assert.rejects(change(otherCustomer, ReplyStatus.candidate))
      await assert.rejects(change(customerId, ReplyStatus.chosen))
      await change(customerId, ReplyStatus.candidate)
      assert.equal(
        (await replica.get(ReplyEntityRepository).getById(reply.id)).status,
        ReplyStatus.candidate
      )
      const choices = await Promise.allSettled(
        [app, replica].map(async (server) =>
          server.get(ProjectService).chooseSpecialist({ replyId: reply.id, customerId }))
      )
      assert.equal(choices.filter((choice) => choice.status === 'fulfilled').length, 1)
      await assert.rejects(
        app
          .get(ProjectService)
          .confirmReply({ projectId: project.id, specialistId: otherSpecialist })
      )
      fail = true
      await assert.rejects(first.refresh(), /Unavailable/)
      assert.deepEqual(subjects('selected'), [])
      fail = false
      await second.refresh()
      assert.deepEqual(subjects('selected'), [specialistId])
      snapshot = []
      await first.refresh()
      assert.deepEqual(subjects('selected'), [specialistId])
      await app.get(ProjectService).rejectReply({ projectId: project.id, specialistId })
      await assert.rejects(
        app.get(ProjectService).confirmReply({ projectId: project.id, specialistId })
      )
      await second.refresh()
      await first.refresh()
      assert.deepEqual(subjects('selected'), [])
      assert.equal(subjects('marketplace').length, 1)
      incomplete = true
      await assert.rejects(first.refresh(), { name: 'IdentityPageError' })
      assert.deepEqual(subjects('participants'), [customerId, specialistId])
      incomplete = false
      roles.delete(specialistId)
      await first.refresh()
      assert.deepEqual(subjects('participants'), [])
      assert.deepEqual(subjects('author'), [])
      assert.deepEqual(subjects('owner'), [customerId])
    } finally {
      await Promise.all([app.close(), replica.close()])
    }
  } finally {
    await run(join(bindir, 'pg_ctl'), ['-D', data, '-m', 'fast', '-w', 'stop'])
  }
})
