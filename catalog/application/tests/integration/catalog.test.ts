import 'reflect-metadata'

import assert         from 'node:assert/strict'
import { execFile }   from 'node:child_process'
import { randomUUID } from 'node:crypto'
import { mkdtemp }    from 'node:fs/promises'
import { mkdir }      from 'node:fs/promises'
import { rm }         from 'node:fs/promises'
import { tmpdir }     from 'node:os'
import { join }       from 'node:path'
import { it }         from 'node:test'
import { promisify }  from 'node:util'

import { Test }       from '@nestjs/testing'

const run = promisify(execFile)

it('preserves existing categories, versions and links, and supports writes and filtered reads on new storage', async (t) => {
  const bindir = (await run('pg_config', ['--bindir'], { encoding: 'utf8' })).stdout.trim()
  const root = await mkdtemp(join(tmpdir(), 'catalog-'))
  t.after(async () => rm(root, { force: true, recursive: true }))
  const data = join(root, 'pg')
  const socket = join(root, 'socket')
  await mkdir(socket)
  const user = 'catalog_test'
  const database = 'catalog_test'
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
    const {
      ApplicationModule,
      CategoryService,
      CategoryGroupService,
      CategoryQueriesService,
      CategoryGroupQueriesService,
    } = await import('../../src/index.js')
    const { DatabaseStatus, PersistenceModule } = await import('@catalog/persistence')
    const connection = ['-h', socket, '-U', user]
    const sql = async (query: string) =>
      (
        await run(
          join(bindir, 'psql'),
          ['-XAt', '-v', 'ON_ERROR_STOP=1', ...connection, '-d', database, '-c', query],
          { encoding: 'utf8' }
        )
      ).stdout.trim()
    const legacy = '11111111-1111-4111-8111-111111111111'
    const legacyGroup = '22222222-2222-4222-8222-222222222222'
    const verifyStorage = async (existing: boolean) => {
      await run(join(bindir, 'createdb'), [...connection, database])
      if (existing) {
        await sql(`create table category_group(id uuid primary key, name varchar not null, version integer not null default 0,
          "createdAt" timestamp not null default now(), "updatedAt" timestamp not null default now());
          create table category(id uuid primary key, name varchar not null, version integer not null default 0,
          "groupId" uuid references category_group, "createdAt" timestamp not null default now(), "updatedAt" timestamp not null default now());
          insert into category_group(id,name) values ('22222222-2222-4222-8222-222222222222','Legacy');
          insert into category(id,name,version,"groupId") values ('11111111-1111-4111-8111-111111111111','Existing',7,'22222222-2222-4222-8222-222222222222')`)
      }
      const createApp = async () =>
        Test.createTestingModule({ imports: [ApplicationModule] }).compile()
      await PersistenceModule.migrate()
      await PersistenceModule.migrate()
      const app = await createApp()
      const replica = await createApp()
      try {
        await Promise.all([app.init(), replica.init()])
        assert.equal(await app.get(DatabaseStatus).isConnected(), true)
        assert.equal(await replica.get(DatabaseStatus).isConnected(), true)
        const categories = app.get(CategoryService)
        const groups = app.get(CategoryGroupService)
        const read = replica.get(CategoryQueriesService)
        const readGroups = app.get(CategoryGroupQueriesService)
        if (existing) {
          const updated = await categories.update({ id: legacy, name: 'Updated legacy' })
          assert.equal(updated.version, 8)
          assert.equal(updated.groupId, legacyGroup)
        } else {
          assert.deepEqual((await read.findAll()).rows, [])
        }
        const groupId = randomUUID()
        const id = randomUUID()
        await groups.create({ id: groupId, name: 'Home improvements' })
        await categories.create({ id, groupId, name: 'Bathroom' })
        await categories.create({ id: randomUUID(), groupId, name: 'Kitchen' })
        const selected = await read.findAll({ id: [id] })
        assert.deepEqual(
          selected.rows.map((row) => row.name),
          ['Bathroom']
        )
        assert.equal(selected.pageInfo.hasNext, false)
        const childMatch = await readGroups.findAll({ search: 'bAth' })
        assert.deepEqual(
          childMatch.rows.map((row) => row.children.map((child) => child.name)),
          [['Bathroom']]
        )
        const groupMatch = await readGroups.findAll({ search: 'HOME' })
        assert.equal(groupMatch.rows[0].children.length, 2)
        await categories.delete({ id })
        assert.deepEqual((await read.findAll({ id: [id] })).rows, [])
        await assert.rejects(categories.update({ id, name: 'Absent' }), {
          name: 'CategoryEntityNotFoundError',
        })
        assert.equal(await sql('select count(*) from catalog_mikro_orm_migrations'), '1')
      } finally {
        await Promise.all([app.close(), replica.close()])
      }
      await run(join(bindir, 'dropdb'), [...connection, database])
    }
    await verifyStorage(false)
    await verifyStorage(true)
  } finally {
    await run(join(bindir, 'pg_ctl'), ['-D', data, '-m', 'fast', '-w', 'stop'])
  }
})
