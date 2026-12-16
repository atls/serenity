import 'reflect-metadata'

import type { Relation }   from '@collaboration/application'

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
      PermissionSynchronizer,
      EditProjects,
      CustomerOrders,
      DirectMessages,
      ManageProjects,
      ReadCustomers,
      ReadProjects,
      SubmitReply,
      ReplySelection,
      ReplyMessages,
      ReadDiscussions,
      ManageSpecialists,
      ReadSpecialists,
      ReadReplies,
    } = await import('@collaboration/application')
    const { PersistenceModule, ReplyRepository } = await import('@collaboration/persistence')
    const { ServiceModule } = await import('../../module.js')
    const { KetoRelations, identityClient } = await import('@collaboration/permissions')
    const { ImageOwnership } = await import('@protos/files/images')
    const { catalogClient } = await import('../../infrastructure/catalog.js')
    const main = randomUUID()
    let listed = true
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
    let offline = false
    const publications: Array<string> = []
    const createApp = async () =>
      Test.createTestingModule({ imports: [ServiceModule] })
        .overrideProvider(catalogClient)
        .useValue({
          getService: () => ({
            getCategories: ({ filters }: { filters: { id: Array<string> } }) =>
              of({
                rows: (listed ? [main, additional] : [additional])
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
          allows: async (namespace: string, object: string, action: string, subject: string) =>
            unavailable
              ? undefined
              : (namespace !== 'Marketplace' ||
                  snapshot.some(
                    (row) =>
                      row.namespace === namespace &&
                      row.object === object &&
                      row.subject_id === subject &&
                      row.relation === (action === 'createProject' ? 'customers' : 'specialists')
                  )) &&
                (namespace !== 'Project' ||
                  action !== 'edit' ||
                  snapshot.some(
                    (row) =>
                      row.namespace === namespace &&
                      row.object === object &&
                      row.subject_id === subject &&
                      row.relation === 'owner'
                  )) &&
                (namespace !== 'Discussion' ||
                  action !== 'send' ||
                  snapshot.some(
                    (row) =>
                      row.namespace === 'Discussion' &&
                      row.object === object &&
                      row.relation === 'participants' &&
                      row.subject_id === subject
                  )),
          include: async (relations: Array<Relation>) => {
            if (fail) throw new Error('Unavailable')
            snapshot.push(...relations)
          },
          replace: async (relations: Array<Relation>) => {
            if (fail) throw new Error('Unavailable')
            snapshot = snapshot
              .filter(
                (existing) =>
                  !relations.some(
                    (row) =>
                      row.namespace === existing.namespace &&
                      row.object === existing.object &&
                      (row.namespace !== 'Marketplace' || row.subject_id === existing.subject_id)
                  )
              )
              .concat(relations)
          },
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
          emit: (topic: string, event: { projectId?: string }) => {
            if (offline && topic === 'collaboration/project-published')
              throw new Error('Search offline')
            events.push(topic)
            if (topic === 'collaboration/project-published' && event.projectId)
              publications.push(event.projectId)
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
      assert.equal(stdout.trim(), '2')
      const settings = {
        id: specialistId,
        formOfWork: FormOfWork.company,
        companyName: 'Acme',
        numberOfEmployees: '4',
        mainSpecialisation: [main],
        additionalSpecialisation: [additional],
        description: 'Example',
      }
      const specialist = app.get(ManageSpecialists)
      const profiles = replica.get(ReadSpecialists)
      await t.test(
        'only grants a verified new profile access after Keto confirms its role',
        async () => {
          await assert.rejects(specialist.update({ ...settings, id: customerId }), {
            name: 'AccessDeniedError',
          })
          assert.deepEqual(snapshot, [])
          unavailable = true
          try {
            await assert.rejects(specialist.update(settings), { name: 'AccessDeniedError' })
            assert.deepEqual(snapshot, [])
          } finally {
            unavailable = false
          }
          fail = true
          try {
            await assert.rejects(specialist.update(settings), { name: 'AccessDeniedError' })
            assert.deepEqual(snapshot, [])
          } finally {
            fail = false
          }
        }
      )
      await assert.rejects(specialist.update({ ...settings, mainSpecialisation: [randomUUID()] }))
      await assert.rejects(
        specialist.update({ ...settings, additionalSpecialisation: [randomUUID()] })
      )
      await assert.rejects(specialist.update({ ...settings, companyName: '' }))
      assert.deepEqual((await profiles.findAll()).rows, [])
      await specialist.update({ ...settings, companyName: '  Acme  ', numberOfEmployees: ' 4 ' })
      await assert.rejects(
        specialist.update({
          ...settings,
          description: 'Rejected',
          additionalSpecialisation: [randomUUID()],
        }),
        { name: 'InvalidSpecialisationError' }
      )
      const saved = (await profiles.findAll(undefined, { id: [specialistId] })).rows[0]
      assert.equal(saved.description, 'Example')
      assert.equal(saved.interaction.name, 'Acme')
      assert.equal(saved.interaction.numberOfEmployees, '4')
      assert.deepEqual(saved.specialisation.main, [main])
      assert.deepEqual(saved.specialisation.additional, [additional])
      const commands = app.get(EditProjects)
      const details = {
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
      }
      await assert.rejects(commands.create({ ...details, photos: ['foreign'] }), {
        name: 'AccessDeniedError',
      })
      await assert.rejects(commands.create({ ...details, categoryId: randomUUID() }), {
        name: 'UnknownCategoryError',
      })
      await assert.rejects(commands.create({ ...details, worksheet: '[' }), {
        name: 'InvalidWorksheetError',
      })
      const project = await commands.create(details)
      const subjects = (relation: string) =>
        snapshot.filter((tuple) => tuple.relation === relation).map((tuple) => tuple.subject_id)
      assert.deepEqual(subjects('owner'), [customerId])
      assert.deepEqual(subjects('specialists'), [specialistId])
      assert.deepEqual(subjects('customers'), [customerId])
      assert.equal(project.id, 'P000001')
      roles.set(otherCustomer, 'customer')
      roles.set(otherSpecialist, 'specialist')
      const queries = app.get(ReadProjects)
      const drafts = { customerId: [customerId] }
      assert.deepEqual((await queries.findAll(undefined, drafts)).rows, [])
      assert.deepEqual((await queries.findAll(undefined, drafts, otherCustomer)).rows, [])
      await t.test(
        'reads the new draft from another replica without waiting for a refresh',
        async () => {
          const owner = replica.get(ReadProjects)
          assert.deepEqual(
            (await owner.findAll(undefined, drafts, customerId)).rows.map((row) => row.id),
            [project.id]
          )
          unavailable = true
          try {
            assert.deepEqual((await owner.findAll(undefined, drafts, customerId)).rows, [])
          } finally {
            unavailable = false
          }
        }
      )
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
      await commands.update(edit)
      await assert.rejects(commands.update({ ...edit, customerId: otherCustomer, name: 'Foreign' }))
      await assert.rejects(commands.update({ ...edit, name: 'Broken', worksheet: 'null' }), {
        name: 'InvalidWorksheetError',
      })
      await assert.rejects(commands.update({ ...edit, name: 'Foreign image', photos: ['foreign'] }))
      listed = false
      await assert.rejects(commands.update({ ...edit, name: 'Removed category' }), {
        name: 'UnknownCategoryError',
      })
      listed = true
      const ids = { id: [project.id] }
      const read = replica.get(ReadProjects)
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
        app.get(CustomerOrders).publishProject({ projectId: project.id, customerId: otherCustomer })
      )
      await assert.rejects(
        app.get(SubmitReply).submit({ projectId: project.id, specialistId, message: 'Too early' })
      )
      const publish = { projectId: project.id, customerId }
      const count = async () =>
        (await replica.get(ReadCustomers).findAll({ id: [customerId] })).rows[0].openProjects
      const sql = async (statement: string) =>
        run(join(bindir, 'psql'), [
          '-X',
          '-v',
          'ON_ERROR_STOP=1',
          '-h',
          socket,
          '-U',
          user,
          '-d',
          database,
          '-c',
          statement,
        ])
      const publisher = app.get(CustomerOrders)
      const secondPublisher = replica.get(CustomerOrders)
      await t.test(
        'rejects incomplete drafts or a removed service without publishing',
        async () => {
          await commands.update({ ...edit, address: '   ' })
          await assert.rejects(publisher.publishProject(publish))
          await commands.update(edit)
          listed = false
          await assert.rejects(publisher.publishProject(publish))
          listed = true
          assert.deepEqual((await read.findAll(undefined, ids)).rows, [])
          const [unchanged] = (await read.findAll(undefined, { ...ids, ...drafts }, customerId))
            .rows
          assert.equal(unchanged.status, 'draft')
          assert.equal(unchanged.publicationDate, null)
          assert.equal(await count(), 0)
          assert.deepEqual(publications, [])
        }
      )
      await t.test(
        'rolls back the counter and emits nothing when writing the project fails',
        async () => {
          await sql('update project set "addressFormatted" = null where id = \'P000001\'')
          await assert.rejects(publisher.publishProject(publish), {
            name: 'IncompleteProjectError',
          })
          await commands.update(edit)
          await sql('update project set "beginningOfWork" = null where id = \'P000001\'')
          await assert.rejects(publisher.publishProject(publish), {
            name: 'IncompleteProjectError',
          })
          await commands.update(edit)
          await sql(
            "alter table project add constraint reject_publication check (status <> 'published')"
          )
          try {
            await assert.rejects(publisher.publishProject(publish), /reject_publication/)
            assert.equal(await count(), 0)
            assert.deepEqual((await read.findAll(undefined, ids)).rows, [])
            assert.deepEqual(publications, [])
          } finally {
            await sql('alter table project drop constraint reject_publication')
          }
          await sql(
            'alter table project_publication_outbox add constraint reject_notice check (false)'
          )
          try {
            await assert.rejects(publisher.publishProject(publish), /reject_notice/)
            assert.equal(await count(), 0)
            assert.deepEqual((await read.findAll(undefined, ids)).rows, [])
            assert.deepEqual(publications, [])
          } finally {
            await sql('alter table project_publication_outbox drop constraint reject_notice')
          }
        }
      )
      await t.test(
        'concurrent publication and an owner retry observe the same transition',
        async () => {
          const [left, right] = await Promise.all([
            publisher.publishProject(publish),
            secondPublisher.publishProject(publish),
          ])
          assert.ok(left.publicationDate)
          assert.equal(right.publicationDate, left.publicationDate)
          const repeated = await publisher.publishProject(publish)
          assert.equal(repeated.publicationDate, left.publicationDate)
          assert.equal(repeated.version, left.version)
          const visible = (await read.findAll(undefined, ids)).rows
          assert.equal(visible.length, 1)
          assert.equal(visible[0].status, 'published')
          assert.equal(visible[0].publicationDate, left.publicationDate)
          await assert.rejects(
            secondPublisher.publishProject({ ...publish, customerId: otherCustomer })
          )
          assert.equal(await count(), 1)
          assert.deepEqual(publications, [project.id])
        }
      )
      assert.equal(subjects('marketplace').length, 1)
      const reply = await app
        .get(SubmitReply)
        .submit({ projectId: project.id, specialistId, message: 'Available' })
      assert.deepEqual(subjects('author'), [specialistId])
      assert.deepEqual(subjects('participants'), [customerId, specialistId])
      const result = await replica
        .get(ReadReplies)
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
      assert.deepEqual(subjects('owner'), [customerId])
      assert.deepEqual(subjects('author'), [specialistId])
      assert.deepEqual(subjects('participants'), [customerId, specialistId])
      assert.equal(subjects('marketplace').length, 1)
      const replies = app.get(ReadReplies)
      const messages = app.get(ReadDiscussions)
      const filter = { id: [reply.id] }
      assert.deepEqual((await replies.findAll(undefined, filter)).rows, [])
      assert.deepEqual((await replies.findAll(undefined, filter, otherCustomer)).rows, [])
      assert.deepEqual((await replies.findAll(undefined, filter, otherSpecialist)).rows, [])
      assert.deepEqual((await messages.findAll(undefined, undefined, otherSpecialist)).rows, [])
      assert.equal((await replies.findAll(undefined, filter, customerId)).rows.length, 1)
      await assert.rejects(
        app
          .get(ReplyMessages)
          .addMessage({ authorId: otherSpecialist, replyId: reply.id, message: 'No' })
      )
      unavailable = true
      assert.equal((await queries.findAll()).rows.length, 1)
      assert.deepEqual((await replies.findAll(undefined, filter, customerId)).rows, [])
      await assert.rejects(
        app.get(ManageProjects).chooseSpecialist({ replyId: reply.id, customerId })
      )
      unavailable = false
      await assert.rejects(
        app.get(ManageProjects).chooseSpecialist({ replyId: reply.id, customerId: otherCustomer })
      )
      const repository = app.get(ReplyRepository)
      const save = repository.save.bind(repository)
      const failure = t.mock.method(repository, 'save', async (row: Parameters<typeof save>[0]) => {
        await save(row)
        throw new Error('Failure after reply write')
      })
      await assert.rejects(
        app.get(ManageProjects).chooseSpecialist({ replyId: reply.id, customerId }),
        /Failure after reply write/
      )
      failure.mock.restore()
      assert.equal((await replica.get(ReplyRepository).getById(reply.id)).status, 'new')
      const change = async (owner: string, status: ReplyStatus) =>
        app.get(ReplySelection).changeStatus({ replyId: reply.id, customerId: owner, status })
      await change(customerId, ReplyStatus.denied)
      await assert.rejects(change(otherCustomer, ReplyStatus.candidate))
      await assert.rejects(change(customerId, ReplyStatus.chosen))
      await change(customerId, ReplyStatus.candidate)
      assert.equal(
        (await replica.get(ReplyRepository).getById(reply.id)).status,
        ReplyStatus.candidate
      )
      const choices = await Promise.allSettled(
        [app, replica].map(async (server) =>
          server.get(ManageProjects).chooseSpecialist({ replyId: reply.id, customerId }))
      )
      assert.equal(choices.filter((choice) => choice.status === 'fulfilled').length, 1)
      await assert.rejects(
        app.get(ReplySelection).confirm({ projectId: project.id, specialistId: otherSpecialist })
      )
      assert.deepEqual(subjects('selected'), [specialistId])
      assert.equal(await first.orderChanged(project.id, reply.id), true)
      assert.deepEqual(subjects('selected'), [specialistId])
      assert.deepEqual(subjects('marketplace'), [])
      fail = true
      await assert.rejects(first.refresh(), /Unavailable/)
      assert.deepEqual(subjects('selected'), [specialistId])
      fail = false
      await second.refresh()
      assert.deepEqual(subjects('selected'), [specialistId])
      snapshot = []
      await first.refresh()
      assert.deepEqual(subjects('selected'), [specialistId])
      await app.get(ReplySelection).reject({ projectId: project.id, specialistId })
      await t.test('notifies search only of committed selection and rejection', () => {
        assert.deepEqual(events.slice(2), [
          'collaboration/project-specialist-selected',
          'collaboration/project-reply-rejected',
        ])
      })
      assert.deepEqual(subjects('selected'), [])
      assert.equal(subjects('marketplace').length, 1)
      await assert.rejects(app.get(ReplySelection).confirm({ projectId: project.id, specialistId }))
      await second.refresh()
      await first.refresh()
      assert.deepEqual(subjects('selected'), [])
      assert.equal(subjects('marketplace').length, 1)
      incomplete = true
      await assert.rejects(first.refresh(), { name: 'IdentityPageError' })
      assert.deepEqual(subjects('participants'), [customerId, specialistId])
      incomplete = false
      const direct = { customerId, specialistId, authorId: customerId, message: 'First' }
      const initial = await app.get(DirectMessages).addMessage(direct)
      const next = await replica
        .get(DirectMessages)
        .addMessage({ ...direct, authorId: specialistId, message: 'Second' })
      assert.equal(initial.discussionId, next.discussionId)
      assert.deepEqual(
        snapshot
          .filter((tuple) => tuple.object === `serenity:${initial.discussionId}`)
          .map((tuple) => tuple.subject_id),
        [customerId, specialistId]
      )
      await assert.rejects(
        replica.get(DirectMessages).addMessage({ ...direct, authorId: otherSpecialist }),
        { name: 'AccessDeniedError' }
      )
      snapshot = snapshot.filter((tuple) => tuple.object !== `serenity:${initial.discussionId}`)
      await assert.rejects(app.get(DirectMessages).addMessage(direct), {
        name: 'AccessDeniedError',
      })
      await t.test(
        'returns each specialist once in stable pages without the lookahead row',
        async () => {
          await specialist.update({ ...settings, id: otherSpecialist })
          const firstPage = await profiles.findAll({ offset: 0, take: 1 })
          const lastPage = await profiles.findAll({ offset: 1, take: 1 })
          assert.equal(firstPage.pageInfo.hasNext, true)
          assert.equal(lastPage.pageInfo.hasNext, false)
          assert.deepEqual(
            [...firstPage.rows, ...lastPage.rows].map((row) => row.id),
            [specialistId, otherSpecialist].sort()
          )
        }
      )
      roles.delete(specialistId)
      await first.refresh()
      assert.deepEqual(subjects('participants'), [])
      assert.deepEqual(subjects('author'), [])
      assert.deepEqual(subjects('owner'), [customerId])
      await t.test(
        'concurrent publication of distinct drafts never loses a customer increment',
        async () => {
          const create = async (name: string) =>
            commands.create({ ...details, name, photos: [], budget: 0 })
          const [left, right] = await Promise.all([create('Left'), create('Right')])
          const before = await count()
          await Promise.all([
            publisher.publishProject({ projectId: left.id, customerId }),
            secondPublisher.publishProject({ projectId: right.id, customerId }),
          ])
          assert.equal(await count(), before + 2)
          assert.deepEqual(publications.slice(1).sort(), [left.id, right.id].sort())
        }
      )
      await t.test(
        'another replica retries a failed notification without publishing the order twice',
        async () => {
          const recovery = await commands.create({
            ...details,
            name: 'Recovery',
            photos: [],
            budget: 20,
          })
          const input = { projectId: recovery.id, customerId }
          const before = await count()
          offline = true
          const committed = await publisher.publishProject(input)
          assert.equal(committed.status, 'published')
          assert.equal(publications.includes(recovery.id), false)
          offline = false
          await sql('update project_publication_outbox set available_at = now()')
          const { ProjectPublication } = await import('@collaboration/persistence')
          await Promise.all([
            app.get(ProjectPublication).deliver(),
            replica.get(ProjectPublication).deliver(),
          ])
          assert.deepEqual(
            publications.filter((id) => id === recovery.id),
            [recovery.id]
          )
          const repeated = await secondPublisher.publishProject(input)
          assert.equal(committed.publicationDate, repeated.publicationDate)
          assert.equal(await count(), before + 1)
          assert.deepEqual(
            publications.filter((id) => id === recovery.id),
            [recovery.id]
          )
        }
      )
    } finally {
      await Promise.all([app.close(), replica.close()])
    }
  } finally {
    await run(join(bindir, 'pg_ctl'), ['-D', data, '-m', 'fast', '-w', 'stop'])
  }
})
