import 'reflect-metadata'

import assert           from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdtemp }      from 'node:fs/promises'
import { mkdir }        from 'node:fs/promises'
import { rm }           from 'node:fs/promises'
import { tmpdir }       from 'node:os'
import { join }         from 'node:path'
import { it }           from 'node:test'

import { Test }         from '@nestjs/testing'

it('counts distinct views under concurrency and adopts activity and counter history', async (t) => {
  const bindir = execFileSync('pg_config', ['--bindir'], { encoding: 'utf8' }).trim()
  const root = await mkdtemp(join(tmpdir(), 'hits-'))
  t.after(() => rm(root, { force: true, recursive: true }))
  const data = join(root, 'pg')
  const socket = join(root, 'socket')
  await mkdir(socket)
  const user = 'hits_test'
  const database = 'hits_test'
  execFileSync(join(bindir, 'initdb'), ['-D', data, '-U', user, '-A', 'trust', '--no-locale'])
  execFileSync(join(bindir, 'pg_ctl'), [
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
    const connection = ['-h', socket, '-U', user]
    const sql = (query: string) =>
      execFileSync(
        join(bindir, 'psql'),
        ['-XAt', '-v', 'ON_ERROR_STOP=1', ...connection, '-d', database, '-c', query],
        { encoding: 'utf8' }
      ).trim()
    for (const existing of [false, true]) {
      execFileSync(join(bindir, 'createdb'), [...connection, database])
      if (existing) {
        sql(`create table "view" (id serial primary key, version integer not null default 0,
          subject varchar not null, resource varchar not null, "createdAt" timestamp not null default now());
          create unique index "IDX_09bdf7cb878aac917493d5dc46" on "view"(subject,resource);
          create table counter (id varchar primary key, version integer not null default 0, value integer not null default 0,
            "createdAt" timestamp not null default now(), "updatedAt" timestamp not null default now());
          create table activity (id varchar primary key, last timestamp not null);
          insert into "view" (subject,resource) values ('old','portfolio');
          insert into counter (id,value,version) values ('portfolio',42,3);
          insert into activity (id,last) values ('existing','2022-01-02T03:04:05')`)
      }
      const app = await Test.createTestingModule({ imports: [CommandsModule] }).compile()
      try {
        await app.init()
        await app.get(MikroORM).migrator.up()
        const tracker = app.get(TrackService)
        if (existing) {
          await tracker.view('old', 'portfolio')
          assert.equal(
            sql("select value || ':' || version from counter where id='portfolio'"),
            '42:3'
          )
          assert.equal(sql("select last::date from activity where id='existing'"), '2022-01-02')
        }
        await Promise.all(
          ['one', 'one', 'two', 'three', 'two'].map((subject) => tracker.view(subject, 'portfolio'))
        )
        assert.equal(sql("select value from counter where id='portfolio'"), existing ? '45' : '3')
        assert.equal(sql('select count(*) from "view"'), existing ? '4' : '3')
        const activity = app.get(TrackActivityService)
        const first = await activity.track('actor')
        const second = await activity.track('actor')
        assert.ok(first && second)
        assert.equal(second.id, 'actor')
        assert.ok(Number.isFinite(first.last) && second.last >= first.last)
        assert.equal(sql("select count(*) from activity where id='actor'"), '1')
        assert.equal(sql('select count(*) from hits_mikro_orm_migrations'), '1')
      } finally {
        await app.close()
      }
      execFileSync(join(bindir, 'dropdb'), [...connection, database])
    }
  } finally {
    execFileSync(join(bindir, 'pg_ctl'), ['-D', data, '-m', 'fast', '-w', 'stop'])
  }
})
