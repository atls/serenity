import assert                      from 'node:assert/strict'
import { execFile }                from 'node:child_process'
import { mkdtemp }                 from 'node:fs/promises'
import { mkdir }                   from 'node:fs/promises'
import { rm }                      from 'node:fs/promises'
import { tmpdir }                  from 'node:os'
import { join }                    from 'node:path'
import { it }                      from 'node:test'
import { promisify }               from 'node:util'

import { Migrator }                from '@mikro-orm/migrations'
import { MikroORM }                from '@mikro-orm/postgresql'

import { Chat }                    from '../../src/entities/Chat.js'
import { Customer }                from '../../src/entities/customer.js'
import { Discussion }              from '../../src/entities/Discussion.js'
import { Message }                 from '../../src/entities/Message.js'
import { ProjectId }               from '../../src/entities/project-id.js'
import { Project }                 from '../../src/entities/project.js'
import { Reply }                   from '../../src/entities/Reply.js'
import { Review }                  from '../../src/entities/Review.js'
import { Specialist }              from '../../src/entities/specialist.js'
import { Migration20261209000005 } from '../../src/migrations/Migration20261209000005.js'
import { Migration20261216000001 } from '../../src/migrations/Migration20261216000001.js'
import { accountSchema }           from '../../src/entities/Account.js'
import { addressSchema }           from '../../src/entities/Address.js'
import { chatSchema }              from '../../src/entities/Chat.js'
import { customerSchema }          from '../../src/entities/customer.js'
import { discussionSchema }        from '../../src/entities/Discussion.js'
import { interactionSchema }       from '../../src/entities/Interaction.js'
import { messageSchema }           from '../../src/entities/Message.js'
import { projectIdSchema }         from '../../src/entities/project-id.js'
import { projectSchema }           from '../../src/entities/project.js'
import { replySchema }             from '../../src/entities/Reply.js'
import { reviewSchema }            from '../../src/entities/Review.js'
import { specialisationSchema }    from '../../src/entities/Specialisation.js'
import { specialistSchema }        from '../../src/entities/specialist.js'

const run = promisify(execFile)

it('creates collaboration storage, adopts existing rows and refuses a partial schema', async (t) => {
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
    const connection = ['-h', socket, '-U', user]
    const sql = async (db: string, query: string) =>
      (
        await run(
          join(bindir, 'psql'),
          ['-XAt', '-v', 'ON_ERROR_STOP=1', ...connection, '-d', db, '-c', query],
          { encoding: 'utf8' }
        )
      ).stdout.trim()
    const open = async (dbName: string) =>
      MikroORM.init({
        host: socket,
        user,
        dbName,
        port: 5432,
        entities: [
          specialistSchema,
          projectSchema,
          specialisationSchema,
          interactionSchema,
          accountSchema,
          addressSchema,
          chatSchema,
          customerSchema,
          reviewSchema,
          projectIdSchema,
          discussionSchema,
          messageSchema,
          replySchema,
        ],
        extensions: [Migrator],
        migrations: {
          tableName: 'collaboration_mikro_orm_migrations',
          snapshot: false,
          migrationsList: [Migration20261209000005, Migration20261216000001],
        },
      })
    await run(join(bindir, 'createdb'), [...connection, database])
    const orm = await open(database)
    try {
      await orm.migrator.up()
      await sql(
        database,
        `insert into project_id default values;
        insert into customer (id,"openProjects") values ('11111111-1111-4111-8111-111111111111',5)`
      )
      await orm.migrator.up()
      assert.equal(
        await sql(database, 'select count(*) from collaboration_mikro_orm_migrations'),
        '2'
      )
    } finally {
      await orm.close(true)
    }
    await run(join(bindir, 'createdb'), [...connection, '-T', database, 'populated'])
    await sql(
      'populated',
      'drop table project_publication_outbox, collaboration_mikro_orm_migrations'
    )
    const adopted = await open('populated')
    try {
      await adopted.migrator.up()
      const em = adopted.em.fork()
      const customer = await em.findOneOrFail(Customer, '11111111-1111-4111-8111-111111111111')
      assert.equal(customer.openProjects, 5)
      const chat = Object.assign(new Chat(), {
        id: '22222222-2222-4222-8222-222222222222',
        customerId: customer.id,
        specialistId: 'specialist',
        discussionId: 'discussion',
      })
      const review = Object.assign(new Review(), {
        id: '33333333-3333-4333-8333-333333333333',
        projectId: 'P000001',
        replyId: 'reply',
        customerId: customer.id,
        specialistId: 'specialist',
        rating: 5,
        comment: 'review',
      })
      await em.persist([chat, review]).flush()
      assert.equal((await adopted.em.fork().findOneOrFail(Review, review.id)).rating, 5)
      assert.equal(
        (await adopted.em.fork().findOneOrFail(Chat, chat.id)).discussionId,
        'discussion'
      )
      assert.equal(await sql('populated', 'select "openProjects" from customer'), '5')
      assert.equal(
        (await sql('populated', 'insert into project_id default values returning id')).split(
          '\n'
        )[0],
        '2'
      )
      const discussion = Object.assign(new Discussion(), {
        id: '44444444-4444-4444-8444-444444444444',
        customerId: customer.id,
        specialistId: 'specialist',
      })
      const message = Object.assign(new Message(), {
        id: '55555555-5555-4555-8555-555555555555',
        authorId: customer.id,
        content: 'hello',
        discussion,
        sendDate: new Date(1700000000000),
      })
      const reply = Object.assign(new Reply(), {
        id: '66666666-6666-4666-8666-666666666666',
        discussion,
        projectId: 'P000001',
        specialistId: 'specialist',
      })
      await em.persist([discussion, message, reply]).flush()
      const thread = await adopted.em
        .fork()
        .findOneOrFail(Discussion, discussion.id, { populate: ['messages', 'reply'] })
      assert.equal(thread.messages.getItems()[0].content, 'hello')
      assert.equal(thread.messages.getItems()[0].sendDate?.getTime(), 1700000000000)
      assert.equal(thread.reply?.discussionId, discussion.id)
      const specialist = Object.assign(new Specialist(), {
        id: '77777777-7777-4777-8777-777777777777',
      })
      specialist.specialisation.main = ['one', 'two']
      specialist.account.stat = { key: 4 }
      specialist.interaction.name = 'Example'
      const project = Object.assign(new Project(), {
        id: 'P000001',
        customerId: customer.id,
        name: 'Example',
        categoryId: 'category',
        budget: 10,
        legalEntitiesOnly: false,
        photos: ['one', 'two'],
      })
      project.address.formatted = 'Example address'
      await em.persist([specialist, project]).flush()
      const stored = await adopted.em.fork().findOneOrFail(Specialist, specialist.id)
      assert.deepEqual(stored.specialisation.main, ['one', 'two'])
      assert.equal(stored.account.stat.key, 4)
      assert.equal(stored.interaction.name, 'Example')
      assert.equal(
        (await adopted.em.fork().findOneOrFail(Project, project.id)).address.formatted,
        'Example address'
      )
      const next = new ProjectId()
      await em.persist(next).flush()
      assert.equal(next.build(), 'P000003')
    } finally {
      await adopted.close(true)
    }
    await run(join(bindir, 'createdb'), [...connection, 'partial'])
    await sql(
      'partial',
      'create table customer (id integer primary key); insert into customer values (5)'
    )
    const partial = await open('partial')
    try {
      await assert.rejects(partial.migrator.up(), /incomplete collaboration storage/i)
      assert.equal(await sql('partial', 'select id from customer'), '5')
    } finally {
      await partial.close(true)
    }
  } finally {
    await run(join(bindir, 'pg_ctl'), ['-D', data, '-m', 'fast', '-w', 'stop'])
  }
})
