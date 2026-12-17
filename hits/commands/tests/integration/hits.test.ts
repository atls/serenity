import 'reflect-metadata'

import assert        from 'node:assert/strict'
import { execFile }  from 'node:child_process'
import { mkdtemp }   from 'node:fs/promises'
import { mkdir }     from 'node:fs/promises'
import { rm }        from 'node:fs/promises'
import { tmpdir }    from 'node:os'
import { join }      from 'node:path'
import { it }        from 'node:test'
import { promisify } from 'node:util'

import { Test }      from '@nestjs/testing'

const run = promisify(execFile)

it('counts distinct views under concurrency and adopts activity and counter history', async (t) => {
  const bindir = (await run('pg_config', ['--bindir'], { encoding: 'utf8' })).stdout.trim()
  const root = await mkdtemp(join(tmpdir(), 'hits-'))
  t.after(async () => rm(root, { force: true, recursive: true }))
  const data = join(root, 'pg')
  const socket = join(root, 'socket')
  await mkdir(socket)
  const user = 'hits_test'
  const database = 'hits_test'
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
    const { CommandsModule, TrackService, TrackActivityService } =
      await import('../../src/index.js')
    const { MikroORM } = await import('@mikro-orm/core')
    const { PersistenceModule } = await import('@hits/persistence')
    const connection = ['-h', socket, '-U', user]
    const sql = async (query: string) =>
      (
        await run(
          join(bindir, 'psql'),
          ['-XAt', '-v', 'ON_ERROR_STOP=1', ...connection, '-d', database, '-c', query],
          { encoding: 'utf8' }
        )
      ).stdout.trim()
    const createApp = async () => Test.createTestingModule({ imports: [CommandsModule] }).compile()
    const verifyStorage = async (existing: boolean) => {
      await run(join(bindir, 'createdb'), [...connection, database])
      if (existing) {
        await sql(`create table "view" (id serial primary key, version integer not null default 0,
          subject varchar not null, resource varchar not null, "createdAt" timestamp not null default now());
          create unique index "IDX_09bdf7cb878aac917493d5dc46" on "view"(subject,resource);
          create table counter (id varchar primary key, version integer not null default 0, value integer not null default 0,
            "createdAt" timestamp not null default now(), "updatedAt" timestamp not null default now());
          create table activity (id varchar primary key, last timestamp not null);
          insert into "view" (subject,resource) values ('old','portfolio');
          insert into counter (id,value,version) values ('portfolio',42,3);
          insert into activity (id,last) values ('existing','2022-01-02T03:04:05')`)
      }
      await PersistenceModule.migrate()
      await PersistenceModule.migrate()
      const app = await createApp()
      const replica = await createApp()
      try {
        await Promise.all([app.init(), replica.init()])
        assert.notEqual(app.get(MikroORM), replica.get(MikroORM))
        const tracker = app.get(TrackService)
        if (existing) {
          await tracker.view('old', 'portfolio')
          assert.equal(
            await sql("select value || ':' || version from counter where id='portfolio'"),
            '42:3'
          )
          assert.equal(
            await sql("select last::date from activity where id='existing'"),
            '2022-01-02'
          )
        }
        await Promise.all(
          ['one', 'one', 'two', 'three', 'two'].map(async (subject) =>
            tracker.view(subject, 'portfolio'))
        )
        assert.equal(
          await sql("select value from counter where id='portfolio'"),
          existing ? '45' : '3'
        )
        assert.equal(await sql('select count(*) from "view"'), existing ? '4' : '3')
        const activity = replica.get(TrackActivityService)
        const first = await activity.track('actor')
        const second = await app.get(TrackActivityService).track('actor')
        assert.ok(first && second)
        assert.equal(second.id, 'actor')
        assert.ok(Math.abs(Date.now() - first.last) < 60_000)
        assert.deepEqual(second, first)
        await sql(
          "update activity set last = (now() at time zone 'UTC') - interval '2 minutes' where id='actor'"
        )
        const refreshed = await activity.track('actor')
        assert.ok(refreshed && refreshed.last >= first.last)
        assert.equal(await sql("select count(*) from activity where id='actor'"), '1')
        assert.equal(await sql('select count(*) from hits_mikro_orm_migrations'), '1')
      } finally {
        await Promise.all([app.close(), replica.close()])
      }
      await run(join(bindir, 'dropdb'), [...connection, database])
    }
    await verifyStorage(false)
    await verifyStorage(true)
    await run(join(bindir, 'createdb'), [...connection, database])
    await sql('create table counter (id integer primary key); insert into counter values (42)')
    const unprepared = await createApp()
    try {
      await unprepared.init()
      assert.equal(await sql("select to_regclass('hits_mikro_orm_migrations') is null"), 't')
    } finally {
      await unprepared.close()
    }
    await assert.rejects(
      PersistenceModule.migrate(),
      /Hits storage must use the final TypeORM primary keys/
    )
    assert.equal(await sql('select id from counter'), '42')
    assert.equal(
      await sql("select to_regclass('activity') is null and to_regclass('view') is null"),
      't'
    )
    assert.equal(await sql('select count(*) from hits_mikro_orm_migrations'), '0')
    await sql('alter table counter rename to legacy_counter')
    await PersistenceModule.migrate()
    assert.equal(await sql('select count(*) from hits_mikro_orm_migrations'), '1')
    assert.equal(await sql('select id from legacy_counter'), '42')
  } finally {
    await run(join(bindir, 'pg_ctl'), ['-D', data, '-m', 'fast', '-w', 'stop'])
  }
})
